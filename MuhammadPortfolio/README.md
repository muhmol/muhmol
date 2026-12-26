# Portfolio: integration guide

## Run it

Install the .NET 10 SDK, open a terminal in this folder (where the .csproj is) and run `dotnet run`.
Open the address shown after "Now listening on:". Press Ctrl+C to stop.
The steps below are only for moving these files into another project.

## 1. Copy the files
Back up (or commit) your project first, then copy these over it:

    Views/Home/Index.cshtml        (replaces yours)
    Views/Shared/_Layout.cshtml    (replaces yours)
    wwwroot/css/site.css           (replaces yours)
    wwwroot/js/site.js             (replaces yours)
    wwwroot/fonts/                 (new: self-hosted fonts and their licences)

`HomeController.Index()` returning `View()` is enough. No packages, Bootstrap or jQuery are needed by these pages.
Your project needs the standard `Views/_ViewImports.cshtml` (with
`@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers`) and `Views/_ViewStart.cshtml`.
`Program.cs` should serve static files (`app.MapStaticAssets()` in the .NET 10 template).
The template's Privacy and Error pages use the new layout, without Bootstrap styling.

## 2. Fill in your details
- LinkedIn URL and email: top of BOTH `_Layout.cshtml` and `Index.cshtml`.
  Also replace the "Add your profile URL" text in the contact section.
- GitHub is set to github.com/muhmol: check it.
- Skill markers (`skillGroups` in `Index.cshtml`): correct any that are wrong.
- Projects (`projects` in `Index.cshtml`): set title, summary, stack, links,
  `Image` (e.g. "~/images/my-project.webp") and `IsPlaceholder: false`.
- About, learning and journey text: edit so it sounds like you.

## 3. Design system
| Token | Value | Use |
|---|---|---|
| --bg / --bg-alt / --card | #0B0D10 / #11151A / #161B22 | page, alternate section, cards |
| --text / --muted | #F0F2F5 / #929AA5 | primary and secondary text |
| --accent | #8B9CF7 | primary button, active states, markers |
| --line | #272D36 | borders |

Type: Space Grotesk (headings), Inter (text), JetBrains Mono (labels).
Layout: label rail (2/12) plus content (10/12). Breakpoints: 1024, 860, 680px.
Components: `.btn`, `.skill-card`, `.project`, `.mark`, `.timeline`, `[data-reveal]`.

## 4. Connecting the contact form (later)
The form currently sends nothing, and says so.

`Models/ContactFormModel.cs`

```csharp
using System.ComponentModel.DataAnnotations;

namespace MuhammadPortfolio.Models;

public class ContactFormModel
{
    [Required, StringLength(100)] public string Name { get; set; } = "";
    [Required, EmailAddress, StringLength(200)] public string Email { get; set; } = "";
    [Required, StringLength(4000)] public string Message { get; set; } = "";
}
```

In `HomeController`:

```csharp
[HttpPost, ValidateAntiForgeryToken]
public async Task<IActionResult> Contact(ContactFormModel model)
{
    if (!ModelState.IsValid)
        TempData["ContactResult"] = "Please check the form and try again.";
    else
    {
        // Send or store the message here. Report success only if this succeeds.
        await _messages.SendAsync(model); // your own service
        TempData["ContactResult"] = "Message sent.";
    }
    return RedirectToAction(nameof(Index), null, null, "contact");
}
```

Then, in the form in `Index.cshtml`:
1. Add `asp-controller="Home" asp-action="Contact"` and set `data-connected="true"`.
2. Remove `disabled` from the button and delete the "isn't connected" note.
3. Put `@TempData["ContactResult"]` inside the `form-result` paragraph.

Before going public, add rate limiting or a spam check.
