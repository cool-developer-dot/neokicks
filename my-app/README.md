# Premium Footwear Collection

A modern, responsive e-commerce website for premium footwear built with Next.js, React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Sleek, responsive design with dark theme
- **Performance Optimized**: Fast loading with Next.js optimizations
- **SEO Ready**: Complete SEO setup with meta tags, sitemap, and robots.txt
- **PWA Support**: Progressive Web App with service worker
- **TypeScript**: Full type safety throughout the application
- **Responsive**: Mobile-first design approach
- **Accessibility**: WCAG compliant components
- **Security**: Security headers and best practices

## 🛠️ Tech Stack

- **Framework**: Next.js 15.4.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **3D Graphics**: Three.js (React Three Fiber)
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/premium-footwear.git
   cd premium-footwear
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration.

4. **Run development server**
   ```bash
   npm run dev
   ```

## 🚀 Production Deployment

### Vercel (Recommended)

1. **Connect to Vercel**
   ```bash
   npm install -g vercel
   vercel login
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

### Manual Deployment

1. **Build for production**
   ```bash
   npm run production:build
   ```

2. **Start production server**
   ```bash
   npm run start
   ```

## 📁 Project Structure

```
my-app/
├── public/                 # Static assets
│   ├── images/            # Image assets
│   ├── manifest.json      # PWA manifest
│   ├── robots.txt         # SEO robots file
│   └── sitemap.xml        # SEO sitemap
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── about/         # About page
│   │   ├── collections/   # Collections page
│   │   ├── shop/          # Shop pages
│   │   ├── contact-us/    # Contact page
│   │   ├── layout.tsx     # Root layout
│   │   ├── page.tsx       # Home page
│   │   ├── globals.css    # Global styles
│   │   ├── error.tsx      # Error page
│   │   └── not-found.tsx  # 404 page
│   ├── components/        # Reusable components
│   ├── lib/               # Utility functions
│   └── contexts/          # React contexts
├── next.config.ts         # Next.js configuration
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# Production Environment Variables
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_APP_NAME=Premium Footwear
NEXT_PUBLIC_APP_DESCRIPTION=Discover the perfect blend of style and comfort

# Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id
NEXT_PUBLIC_GTM_ID=your-google-tag-manager-id

# Performance Monitoring
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn

# API Configuration
NEXT_PUBLIC_API_URL=https://api.your-domain.com
```

### SEO Configuration

Update the following files for your domain:

1. **`src/app/layout.tsx`**: Update metadata URLs
2. **`public/sitemap.xml`**: Update URLs and dates
3. **`public/robots.txt`**: Update sitemap URL
4. **`next.config.ts`**: Update redirects and headers

## 📊 Performance Optimization

### Built-in Optimizations

- **Image Optimization**: Next.js Image component with WebP/AVIF support
- **Code Splitting**: Automatic code splitting by pages
- **Bundle Analysis**: Use `npm run analyze` to analyze bundle size
- **Caching**: Static assets cached for 1 year
- **Compression**: Gzip compression enabled
- **Minification**: SWC minification for faster builds

### Performance Monitoring

```bash
# Analyze bundle size
npm run analyze

# Run performance tests
npm run test:coverage
```

## 🔒 Security

### Security Headers

The application includes the following security headers:

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### Best Practices

- Input validation and sanitization
- CSRF protection
- Secure cookie settings
- Content Security Policy (CSP)
- Regular dependency updates

## 📱 PWA Features

### Progressive Web App

- **Offline Support**: Service worker for offline functionality
- **Installable**: Can be installed on mobile devices
- **App-like Experience**: Full-screen mode and native feel
- **Push Notifications**: Ready for push notification implementation

### PWA Configuration

Update `public/manifest.json` with your app details:

```json
{
  "name": "Premium Footwear Collection",
  "short_name": "Premium Footwear",
  "description": "Discover the perfect blend of style and comfort",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#0a0a23"
}
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📈 Analytics

### Google Analytics

Add your Google Analytics ID to `.env.local`:

```env
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

### Performance Monitoring

The application includes performance monitoring with:

- Core Web Vitals tracking
- Page load time monitoring
- User interaction tracking
- Error tracking and reporting

## 🔄 CI/CD

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run test
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**: Run `npm run clean` and rebuild
2. **Type Errors**: Run `npm run type-check`
3. **Linting Issues**: Run `npm run lint:fix`
4. **Performance Issues**: Run `npm run analyze`

### Debug Mode

```bash
# Enable debug logging
DEBUG=* npm run dev
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support, email support@premium-footwear.com or create an issue in the repository.

## 🔄 Updates

Keep your dependencies updated:

```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Update to latest versions
npx npm-check-updates -u && npm install
```

---

**Built with ❤️ by the Premium Footwear Team**
