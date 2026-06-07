# Contributing Guidelines

Thank you for considering contributing to NestAngularCrud!

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow

## How to Contribute

### Reporting Bugs

1. Check existing issues first
2. Create new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (OS, Node version, etc.)
   - Screenshots/logs if applicable

### Suggesting Features

1. Check existing issues and discussions
2. Create new issue with:
   - Clear description of feature
   - Use cases and benefits
   - Potential implementation approach
   - Any alternatives considered

### Code Contributions

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature-name`
3. **Make your changes**
4. **Write/update tests**
5. **Update documentation**
6. **Commit with clear messages**: `git commit -m "Add feature X"`
7. **Push to branch**: `git push origin feature/your-feature-name`
8. **Create Pull Request**

### Development Setup

```bash
# Clone repository
git clone https://github.com/yourusername/NestAngularCrud.git
cd NestAngularCrud

# Setup backend
cd backend
npm install
cp .env.example .env
npm run start:dev

# Setup frontend (new terminal)
cd frontend
npm install
npm start
```

## Code Standards

### TypeScript
- Use strict TypeScript settings
- Add proper type annotations
- Use interfaces for data structures
- Document complex logic with comments

### Angular
- Follow Angular style guide
- Use OnPush change detection where possible
- Unsubscribe from observables to prevent memory leaks
- Use trackBy in *ngFor

### NestJS
- Follow NestJS best practices
- Use dependency injection
- Create DTOs for validation
- Document endpoints with Swagger decorators

### Styling
- Use CSS classes consistently
- Follow existing naming conventions
- Ensure responsive design
- Test on mobile devices

### Testing
- Write unit tests for new features
- Maintain or improve code coverage
- Test edge cases
- Update E2E tests as needed

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Build, dependencies, etc.

**Example:**
```
feat(users): add user pagination

Implement pagination for user list endpoint.
- Add skip and limit query parameters
- Update API response with pagination metadata
- Add pagination UI controls

Fixes #123
```

## Pull Request Process

1. **Update tests** to cover new functionality
2. **Update documentation** and README if needed
3. **Ensure all tests pass**: `npm run test`
4. **Ensure no linting errors**: `npm run lint`
5. **Provide clear PR description**
6. **Link related issues**
7. **Request review from maintainers**

## Documentation

- Update README.md if adding features
- Add code comments for complex logic
- Update API documentation for endpoint changes
- Keep GETTING_STARTED.md current

## Performance Considerations

- Optimize database queries with indexes
- Implement pagination for large datasets
- Use lazy loading in Angular
- Minimize bundle size
- Cache API responses appropriately

## Security

- Never commit secrets or credentials
- Use environment variables for sensitive data
- Validate all user inputs
- Use HTTPS in production
- Keep dependencies updated
- Don't expose sensitive error details

## Testing Guidelines

### Backend
```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

### Frontend
```bash
npm run test
```

## Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create git tag: `git tag v1.0.0`
4. Push tag: `git push origin v1.0.0`
5. Create GitHub release with notes

## Questions?

- Create an issue with label `question`
- Check existing discussions
- Review documentation

## License

By contributing, you agree your code will be licensed under the MIT License.

---

Thank you for contributing to making NestAngularCrud better! 🚀
