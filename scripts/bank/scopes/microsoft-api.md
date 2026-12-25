# Scope: Name a Windows or .NET API or framework
id: microsoft-api · by: claude (draft: the owner may veto any line)

A named Microsoft API, framework or programming technology that developers build software against, current or retired: DirectX, .NET, Win32, COM, MFC, WPF, ODBC. The unit is the named technology or family, not a call inside it. Aliases and product versions count as the same answer (WinAPI = Win32, Direct3D 11 = Direct3D). "Framework" invites the .NET family and its libraries, but the category stays on Windows-platform programming technologies. It does not cover the wider Microsoft ecosystem of cloud services, SDK bundles, tools and languages.

## Sub-kinds
- Windows platform APIs: Win32 (WinAPI), Windows Runtime (WinRT), GDI, GDI+, Winsock, WASAPI
- .NET family: .NET, .NET Framework, ASP.NET, Blazor, WPF, WinForms, WCF, Entity Framework, ADO.NET, LINQ
- DirectX family: DirectX, Direct3D, Direct2D, DirectInput, XInput, DirectWrite, DirectSound, DirectShow, DirectML
- Component and legacy frameworks: COM, DCOM, OLE, ActiveX, MFC, ATL, Silverlight, XNA
- Data access: ODBC, OLE DB, ADO, DAO, ADO.NET
- Driver frameworks: WDF, KMDF, UMDF, WDM

## In
- .NET family frameworks and libraries (ASP.NET, Blazor, WPF, WinForms, Entity Framework, ADO.NET, LINQ), because "framework" invites them.
- DirectX family members including Direct3D, DirectInput, XInput and DirectWrite.
- WinAPI as an alias of Win32.
- Retired or legacy Windows APIs and frameworks (COM, OLE, ActiveX, MFC, ATL, Silverlight, XNA).
- Named driver frameworks (WDF, KMDF, UMDF) and driver models such as WDM, since they are programming frameworks, not kits.
- A technology by its common name or a well-known abbreviation (Windows Presentation Foundation = WPF).

## Out
- Cloud platforms and services (Azure, Microsoft Graph), which are services, not Windows programming APIs or frameworks.
- SDKs and kits that are not APIs (WDK, Xbox Game Development Kit/GDK, Windows SDK). Only the driver frameworks inside the WDK count.
- Programming languages (C#, TypeScript, Visual Basic, F#) and developer tools (VS Code, Visual Studio, MSBuild, PowerShell).
- Individual Win32 functions, structs, macros and constants (CreateFileW, HRESULT, WM_PAINT), and any other single API call or config symbol.
- End-user apps and products (Word, Excel, Teams, Windows itself).
- Per-version labels that are not a separate technology (DirectX 12, .NET 8): name the family.

## Examples
- off-by-one: Win32, .NET, DirectX, COM, WPF
- npe: MFC, ODBC, ASP.NET, Direct3D, LINQ
- leak: WinForms, ADO.NET, Entity Framework, WinAPI, ActiveX
- race: Silverlight, XNA, ATL, DirectInput, WDF
- heisenbug: KMDF, XInput, OLE DB, DirectShow, Blazor
