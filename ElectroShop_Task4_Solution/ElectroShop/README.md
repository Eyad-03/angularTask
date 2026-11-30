# ElectroShop – Dynamic Product Management

Angular project solution for all 7 parts of ElectroShop Task 4.

## Requirements
- Node.js 20.19.0 or newer (Node 22 LTS is recommended)
- npm

## Run the project
1. Extract the ZIP file.
2. Open the `ElectroShop` folder in VS Code.
3. Open the terminal inside that folder.
4. Run:

   ```bash
   npm install
   ```

5. Start Angular:

   ```bash
   npm start
   ```

6. The browser opens at `http://localhost:4200/`.

## Important: No Standalone
This project uses `standalone: false` and `AppModule` (`app.module.ts`). Both components are declared in the module. `CommonModule` is available through `BrowserModule`, so `ngClass` and `ngStyle` work without extra imports.

## Test the conditions
Open `src/app/components/product-list/product-list.component.ts`:
- Change `orderStatus` to `Pending`, `Processing`, `Shipped`, or `Delivered` to test `@switch`.
- Change `selectedCategory` to `All Products`, `Electronics`, or `Accessories` to test the category messages.

Product images are loaded from Unsplash, so an internet connection is needed to display them.
