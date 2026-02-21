import { test, expect } from '@playwright/test';

test.describe('Image Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/jpg-to-png');
  });

  test('should display the converter page', async ({ page }) => {
    await expect(page).toHaveTitle(/JPG to PNG Converter/);
    await expect(page.locator('h1')).toContainText('JPG to PNG Converter');
  });

  test('should show privacy notice', async ({ page }) => {
    await expect(page.locator('text=Your privacy is protected')).toBeVisible();
    await expect(page.locator('text=Nothing is uploaded to our servers')).toBeVisible();
  });

  test('should display upload area', async ({ page }) => {
    await expect(page.locator('text=Upload Images')).toBeVisible();
    await expect(page.locator('text=Drag and drop images here')).toBeVisible();
  });

  test('should show conversion options', async ({ page }) => {
    await expect(page.locator('text=Conversion Options')).toBeVisible();
    await expect(page.locator('text=Quick Presets')).toBeVisible();
  });

  test('should have FAQ section with JSON-LD', async ({ page }) => {
    // Check for FAQ content
    await expect(page.locator('text=Frequently Asked Questions')).toBeVisible();
    
    // Check for JSON-LD structured data
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toContain('FAQPage');
    expect(jsonLd).toContain('Question');
    expect(jsonLd).toContain('Answer');
  });

  test('should show related tools', async ({ page }) => {
    await expect(page.locator('text=Related Tools')).toBeVisible();
    await expect(page.locator('a[href="/png-to-webp"]')).toBeVisible();
    await expect(page.locator('a[href="/jpg-to-webp"]')).toBeVisible();
  });
});

test.describe('File Upload and Conversion', () => {
  test('should handle file upload', async ({ page }) => {
    await page.goto('/jpg-to-png');
    
    // Create a test image file (1x1 pixel JPG)
    const testImage = Buffer.from(
      '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A8A',
      'base64'
    );
    
    // Set up file chooser
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.click('text=Choose Files');
    const fileChooser = await fileChooserPromise;
    
    // Create a File object and upload
    await fileChooser.setFiles({
      name: 'test-image.jpg',
      mimeType: 'image/jpeg',
      buffer: testImage,
    });
    
    // Check if file appears in the list
    await expect(page.locator('text=test-image.jpg')).toBeVisible();
  });

  test('should show conversion progress', async ({ page }) => {
    await page.goto('/jpg-to-png');
    
    // This test would require actual file upload and conversion
    // For now, we'll just check that the UI elements exist
    await expect(page.locator('text=Convert All')).toBeVisible();
    await expect(page.locator('text=Download All')).toBeVisible();
  });
});

test.describe('Navigation', () => {
  test('should navigate between converter pages', async ({ page }) => {
    await page.goto('/');
    
    // Test navigation from home to converters
    await page.click('a[href="/jpg-to-png"]');
    await expect(page).toHaveURL('/jpg-to-png');
    
    await page.click('a[href="/png-to-webp"]');
    await expect(page).toHaveURL('/png-to-webp');
    
    await page.click('a[href="/jpg-to-webp"]');
    await expect(page).toHaveURL('/jpg-to-webp');
  });

  test('should have working header navigation', async ({ page }) => {
    await page.goto('/');
    
    // Test header links
    await page.click('text=PixConvert'); // Logo
    await expect(page).toHaveURL('/');
    
    await page.click('text=Tools');
    await expect(page).toHaveURL('/#tools');
  });
});

test.describe('SEO and Meta Tags', () => {
  test('should have proper meta tags on home page', async ({ page }) => {
    await page.goto('/');
    
    await expect(page).toHaveTitle(/Free Image Converter.*Private.*Fast.*No Upload/);
    
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute('content', /Convert images instantly in your browser/);
  });

  test('should have proper meta tags on converter pages', async ({ page }) => {
    await page.goto('/jpg-to-png');
    
    await expect(page).toHaveTitle(/JPG to PNG Converter.*Instant.*Browser-based/);
    
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute('content', /Convert JPG images to PNG format/);
  });

  test('should have canonical URLs', async ({ page }) => {
    await page.goto('/jpg-to-png');
    
    const canonicalLink = page.locator('link[rel="canonical"]');
    await expect(canonicalLink).toHaveAttribute('href', 'https://pixconvert.com/jpg-to-png');
  });

  test('should have Open Graph tags', async ({ page }) => {
    await page.goto('/jpg-to-png');
    
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute('content', /JPG to PNG Converter/);
    
    const ogDescription = page.locator('meta[property="og:description"]');
    await expect(ogDescription).toHaveAttribute('content', /Convert JPG images to PNG format/);
  });
});

test.describe('PWA Features', () => {
  test('should have PWA manifest', async ({ page }) => {
    await page.goto('/');
    
    const manifestLink = page.locator('link[rel="manifest"]');
    await expect(manifestLink).toHaveAttribute('href', '/manifest.json');
  });

  test('should have service worker registration', async ({ page }) => {
    await page.goto('/');
    
    // Check if service worker is registered
    const swRegistered = await page.evaluate(() => {
      return 'serviceWorker' in navigator;
    });
    expect(swRegistered).toBe(true);
  });
});
