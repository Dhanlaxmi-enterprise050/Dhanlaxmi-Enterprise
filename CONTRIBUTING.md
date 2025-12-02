# Contributing Guide

## Code Style

- Use TypeScript for all new files
- Follow existing code structure and patterns
- Use meaningful variable and function names
- Add comments for complex logic

## Component Structure

```typescript
'use client' // Only if using hooks/state

import { ... } from '...'

interface Props {
  // Define props
}

export default function ComponentName({ prop1, prop2 }: Props) {
  // Component logic
  return (
    // JSX
  )
}
```

## File Naming

- Components: PascalCase (e.g., `BookingForm.tsx`)
- Utilities: camelCase (e.g., `formatPrice.ts`)
- Pages: Use Next.js App Router conventions

## Git Workflow

1. Create a feature branch
2. Make changes
3. Test thoroughly
4. Commit with descriptive messages
5. Push and create pull request

## Testing Checklist

Before submitting:
- [ ] Test on desktop (Chrome, Firefox, Safari)
- [ ] Test on mobile (iOS Safari, Android Chrome)
- [ ] Verify all forms work
- [ ] Check API routes
- [ ] Test admin functionality
- [ ] Verify no console errors
- [ ] Check accessibility (keyboard navigation)

## Questions?

Contact: info@dhanlaxmi.com

