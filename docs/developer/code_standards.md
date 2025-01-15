# Development Guidelines and Conventions

## Naming Conventions

### General Principles

Our codebase follows strict naming conventions to maintain consistency and clarity. Names should be descriptive and meaningful, avoiding ambiguity and unnecessary abbreviations. For example, instead of using a generic name like `Item`, use a more descriptive name that indicates the component's purpose, such as `ProductCard` or `NavigationLink`.

Remember that while brevity can be appealing, clarity should never be sacrificed. Using complete, descriptive variable names helps future developers (including yourself) understand the code's purpose without needing to dive into the implementation details.

### Specific Conventions

For files and components, we follow these specific patterns:

- **Files**: Use lower-kebab-case

  ```
  user-profile.tsx
  navigation-menu.component.tsx
  ```

- **Components**: Use PascalCase

  ```typescript
  export function UserProfile() { ... }
  export function NavigationMenu() { ... }
  ```

- **Utility Functions**: Use camelCase
  ```typescript
  export function formatUserName() { ... }
  export function calculateTotalPrice() { ... }
  ```

Important: Never use underscores (\_) in file or folder names.

## File Organization

### Collocation Strategy

We follow a collocation approach where related files are kept together. This means keeping all files related to a component in the same directory:

```
ComponentName/
  ├── index.tsx
  ├── ComponentName.test.tsx
  ├── ComponentName.types.ts
  ├── ComponentName.query.ts
  └── ComponentName.module.css (if necessary)
```

Common types that are shared across multiple components should be stored in a dedicated types file at the appropriate level of the directory structure.

## Styling Approach

### Tailwind CSS Implementation

We primarily use Tailwind CSS with the following guidelines:

1. Prefer inline class names for component styling

   ```jsx
   <div className="flex items-center justify-between p-4 bg-white">
   ```

2. Use CSS modules sparingly, only when necessary for complex styling patterns or when inline styles would harm readability

## Version Control Practices

### Branch Naming

Branches should follow this structure:

```
{type}/CAP-{ticket-number}-{descriptive-name}
```

Where `type` is one of:

- feature
- bug
- task

Example:

```
feature/CAP-123-add-user-authentication
```

### Commit Messages

Commit messages should follow this pattern:

```
{type}/CAP-{ticket-number}: {descriptive message}
```

Example:

```
feature/CAP-123: Implement OAuth2 authentication flow
```

## Pull Request Guidelines

### Naming Convention

Pull request names should mirror branch names but with initial capitalization:

```
Feature/CAP-123-add-user-authentication
```

### Process Requirements

1. Every pull request requires at least one approved review before merging
2. When addressing review comments:
   - Make all requested changes
   - Push updates in a single batch
   - Notify the reviewer that the PR is ready for re-review

### Best Practices

1. Keep commits focused and atomic
2. Write meaningful commit messages that explain the "why" not just the "what"
3. Update PR descriptions with relevant context and testing notes

## Accessibility Standards

Our application must be accessible to all users. Implement these accessibility features:

### Motion and Animations

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### ARIA Implementation

- Use appropriate ARIA labels for all interactive elements
- Implement proper heading hierarchy
- Ensure proper focus management
- Maintain sufficient color contrast
- Provide alternative text for images

Example:

```jsx
<button aria-label="Close navigation menu" aria-expanded={isOpen} onClick={handleClose}>
  {/* Button content */}
</button>
```

This list of accessibility requirements is not exhaustive. Developers should constantly evaluate and implement additional accessibility features as needed to ensure our application remains accessible to all users.
