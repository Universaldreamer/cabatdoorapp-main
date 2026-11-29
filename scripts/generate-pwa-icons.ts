// Utility to generate PWA icons from logo
// This is a helper script - you can use online tools or image processing libraries

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const inputLogo = path.join(process.cwd(), 'public', 'logo.png');
const outputDir = path.join(process.cwd(), 'public');

async function generateIcons() {
    try {
        // Check if sharp is available
        if (!sharp) {
            console.log('Sharp is not installed. Please install it with: pnpm add -D sharp');
            console.log('Or use an online tool to generate PWA icons from your logo.png');
            return;
        }

        console.log('Generating PWA icons...');

        for (const size of sizes) {
            const outputPath = path.join(outputDir, `icon-${size}x${size}.png`);

            await sharp(inputLogo)
                .resize(size, size, {
                    fit: 'contain',
                    background: { r: 255, g: 255, b: 255, alpha: 1 }
                })
                .png()
                .toFile(outputPath);

            console.log(`Generated: icon-${size}x${size}.png`);
        }

        console.log('All icons generated successfully!');
    } catch (error) {
        console.error('Error generating icons:', error);
        console.log('\nAlternative: Use an online PWA icon generator:');
        console.log('1. https://www.pwabuilder.com/imageGenerator');
        console.log('2. https://realfavicongenerator.net/');
        console.log('3. Upload your logo.png and download the generated icons');
    }
}

generateIcons();
