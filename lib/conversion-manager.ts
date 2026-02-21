import { ConversionOptions, ConversionResult, FileQueueItem } from './types'

export class ConversionManager {
  private workers: Worker[] = []
  private maxWorkers = navigator.hardwareConcurrency || 4
  private activeConversions = new Map<string, Worker>()
  private queue: FileQueueItem[] = []
  private onProgress?: (id: string, progress: number) => void
  private onComplete?: (id: string, result: ConversionResult) => void
  private onError?: (id: string, error: string) => void

  constructor() {
    this.initializeWorkers()
  }

  private initializeWorkers() {
    for (let i = 0; i < this.maxWorkers; i++) {
      const worker = new Worker(
        new URL('./workers/conversion-worker.ts', import.meta.url),
        { type: 'module' }
      )

      worker.onmessage = (event) => {
        const { type, id, progress, result } = event.data

        switch (type) {
          case 'progress':
            this.onProgress?.(id, progress)
            break
          case 'result':
            this.activeConversions.delete(id)
            if (result.success) {
              this.onComplete?.(id, result)
            } else {
              this.onError?.(id, result.error || 'Conversion failed')
            }
            this.processQueue()
            break
        }
      }

      worker.onerror = (error) => {
        console.error('Worker error:', error)
        // Find the conversion that failed and handle it
        for (const [id, workerRef] of this.activeConversions) {
          if (workerRef === worker) {
            this.activeConversions.delete(id)
            this.onError?.(id, 'Worker error occurred')
            break
          }
        }
        this.processQueue()
      }

      this.workers.push(worker)
    }
  }

  setCallbacks(callbacks: {
    onProgress?: (id: string, progress: number) => void
    onComplete?: (id: string, result: ConversionResult) => void
    onError?: (id: string, error: string) => void
  }) {
    this.onProgress = callbacks.onProgress
    this.onComplete = callbacks.onComplete
    this.onError = callbacks.onError
  }

  async convertFile(
    file: File,
    options: ConversionOptions,
    onProgress?: (progress: number) => void
  ): Promise<ConversionResult> {
    const id = Math.random().toString(36).substr(2, 9)
    
    return new Promise((resolve, reject) => {
      const fileData = file.arrayBuffer()
      
      fileData.then((buffer) => {
        const worker = this.getAvailableWorker()
        if (!worker) {
          reject(new Error('No available workers'))
          return
        }

        this.activeConversions.set(id, worker)

        const tempOnProgress = this.onProgress
        const tempOnComplete = this.onComplete
        const tempOnError = this.onError

        this.onProgress = (workerId, progress) => {
          if (workerId === id) {
            onProgress?.(progress)
          }
          tempOnProgress?.(workerId, progress)
        }

        this.onComplete = (workerId, result) => {
          if (workerId === id) {
            this.onProgress = tempOnProgress
            this.onComplete = tempOnComplete
            this.onError = tempOnError
            resolve(result)
          }
          tempOnComplete?.(workerId, result)
        }

        this.onError = (workerId, error) => {
          if (workerId === id) {
            this.onProgress = tempOnProgress
            this.onComplete = tempOnComplete
            this.onError = tempOnError
            reject(new Error(error))
          }
          tempOnError?.(workerId, error)
        }

        worker.postMessage({
          type: 'convert',
          id,
          fileData: buffer,
          fileName: file.name,
          fileType: file.type,
          options,
        })
      }).catch(reject)
    })
  }

  private getAvailableWorker(): Worker | null {
    for (const worker of this.workers) {
      if (!Array.from(this.activeConversions.values()).includes(worker)) {
        return worker
      }
    }
    return null
  }

  private processQueue() {
    // Process any queued conversions
    if (this.queue.length > 0 && this.getAvailableWorker()) {
      const item = this.queue.shift()
      if (item) {
        this.convertFile(item.file, {
          format: 'png', // This should come from the item
          quality: 85,
          stripMetadata: true,
          colorSpace: 'srgb',
        } as ConversionOptions)
      }
    }
  }

  cancelConversion(id: string) {
    const worker = this.activeConversions.get(id)
    if (worker) {
      worker.terminate()
      this.activeConversions.delete(id)
      
      // Recreate the worker
      const workerIndex = this.workers.indexOf(worker)
      if (workerIndex !== -1) {
        this.workers[workerIndex] = new Worker(
          new URL('./workers/conversion-worker.ts', import.meta.url),
          { type: 'module' }
        )
      }
      
      this.onError?.(id, 'Conversion cancelled')
      this.processQueue()
    }
  }

  destroy() {
    this.workers.forEach(worker => worker.terminate())
    this.workers = []
    this.activeConversions.clear()
    this.queue = []
  }
}

// Singleton instance
export const conversionManager = new ConversionManager()
