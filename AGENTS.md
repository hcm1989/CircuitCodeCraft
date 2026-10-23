# Agent notes

Add a finished project as one `defineProject` entry in `CircuitCodeCraft/ClientApp/src/projects/catalog.js`. Point `Page` at a component file. The drawer and the routes read that list. A discipline row appears only when the catalog has at least one entry for it.

Stay on .NET 7 and create-react-app. Do not upgrade either one in passing.

## Run locally

On Windows, from the repository root:

1. `dotnet dev-certs https --trust`
2. `cd CircuitCodeCraft\ClientApp` and `npm install`
3. `cd ..` and `dotnet run`

`dotnet run` uses the development certificate. SpaProxy keeps the React dev server at `https://localhost:44413`. The site profile listens at `https://localhost:7146`. To start only the React server, run `npm start` in `CircuitCodeCraft\ClientApp`.

A production certificate comes from user-secrets or environment variables, never the repo. From `CircuitCodeCraft`:

`dotnet user-secrets set "Kestrel:Certificates:Default:Path" "C:\path\to\certificate.pfx"`

`dotnet user-secrets set "Kestrel:Certificates:Default:Password" "your-certificate-password"`

Or set `Kestrel__Certificates__Default__Path` and `Kestrel__Certificates__Default__Password`. When neither is set, startup keeps the development certificate and does not look for a certificate file.

These projects are named for later, when reviewed copy arrives. Do not add catalog entries for them, and do not invent a title, a body, or alt text.

- SuperIntelligentHome
- Mystique RS485-to-Wi-Fi converter
- Sentinel I2C expansion board
