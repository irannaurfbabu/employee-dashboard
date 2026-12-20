# Employee Dashboard (Angular 22)

Employee dashboard built with NgModules (`HRModule`, `SharedModule`), a mock `EmployeeService`,
and the custom `appHighPerformance` attribute directive (highlights ratings strictly above 4.5).

## Run
```bash
npm install
ng serve        # or: npm start  -> http://localhost:4200
```

## Test and build
```bash
ng test --no-watch   # 38 unit tests (Vitest + jsdom)
ng build
```

## Structure
- `src/app/shared`: `SharedModule`, `HighPerformanceDirective`, `InitialsPipe`
- `src/app/hr`: `HRModule`, `EmployeeService`, dashboard / list / details components
- Communication: list `@Output() employeeSelected` -> dashboard (signal) -> details `@Input() employee`
