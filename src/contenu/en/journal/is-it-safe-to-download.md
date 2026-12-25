---
title: "Is it safe to download?"
date: 2026-12-23
description: "A practical guide to checking a website, link or file before you open or run it."
tags:
  - cybersecurite
  - telechargement
  - guide
translationKey: peut-on-telecharger-sans-danger
sourceHash: fd7ccd3ac2ff
draft: false


---

<a id="haut"></a>

*A practical guide to checking websites, download links, installers, archives, apps and files before you open or run them.*

---

### Table of contents

- [Introduction](#introduction)
- [The checking system](#systeme)
- [Level 1 — Quick check / beginner](#niveau-1)
  - [1. Browser protection](#s1)
  - [2. Source and community reputation](#s2)
  - [3. Checking the URL and domain](#s3)
  - [4. Looking at download buttons](#s4)
  - [5. File size and expected content](#s5)
- [Level 2 — Intermediate check](#niveau-2)
  - [6. Show file extensions](#s6)
  - [7. Checking the name and extension](#s7)
  - [8. Archives and compressed files](#s8)
  - [9. VirusTotal: a full guide to scanning](#s9)
  - [10. Checking the SHA-256 hash](#s10)
  - [11. Operating system security checks](#s11)
  - [12. Digital signatures and certificates](#s12)
- [Level 3 — Advanced check](#niveau-3)
  - [13. Static analysis and metadata](#s13)
  - [14. Dynamic analysis and online sandbox reports](#s14)
  - [15. Local isolation and Windows Sandbox](#s15)
  - [16. Behavioural indicators](#s16)
  - [17. Checking torrents and multi-part downloads](#s17)
- [Full checklist](#liste-complete)
- [Reasons to stop immediately](#arret-immediat)
- [Reference tables: safe or risky](#tableaux)
- [Frequently asked questions](#faq)
- [Cybersecurity vocabulary](#vocabulaire)
- [Recommended tools and resources](#outils)
- [Sources and further reading](#sources)

---

<a id="introduction"></a>

## Introduction

Downloading a file doesn't mean you can trust it.

A legitimate website can show a malicious advert. A well-known file host can hold a dangerous upload from a user. A file can have a convincing name and still be malware. And, although it's unlikely, a file that no antivirus detects can still be malicious.

**No single check can guarantee that a website or file is safe.** The best approach is to combine independent checks:

1. Check the website and the organisation behind it.
2. Look at the exact destination of the download link.
3. Check the name, type and contents of the downloaded file.
4. Look up reputation results and compare with a trusted hash when one exists.
5. Check signatures and metadata where relevant.
6. Don't run a file while important warning signs remain unexplained.

This guide starts from the resources maintained by the FMHY community, in particular its [beginner's guide](https://fmhy.net/beginners-guide) and its [Adblocking / Privacy](https://fmhy.net/privacy), [Downloading](https://fmhy.net/downloading), [Unsafe Sites](https://fmhy.net/unsafe) and [SafeGuard](https://fmhy.github.io/FMHY-SafeGuard/) pages. It also includes extra checks at operating system and file level. These additions are presented as general defensive practices. Follow the links above to learn more about the subject.

> **Note:** you can read part of the guide to learn how to download safely, or read all of it to learn how to check a file. For most people, levels 1 and 2 are enough!

<a id="systeme"></a>

### The checking system

Use these practical decision labels. They are neither mathematical probabilities of infection nor guarantees.

**Colour code:** 🟢 **GREEN = reassuring sign**, 🟠 **ORANGE = look closer**, 🔴 **RED = stop**

| Rating | Meaning | What to do |
|---|---|---|
| 🟢 **No major warning found** | The checks done so far are consistent | Carry on with the other checks that apply |
| 🟠 **Uncertain** | Things are missing, incomplete or unexplained | Don't run the file |
| 🔴 **Serious concern** | There is a credible warning or a serious inconsistency | Stop; don't open or install it |

#### One main tool per task

To avoid needless overlap, this guide picks one main option for each task.

| Task | Main option |
|---|---|
| Browser protection against adverts and redirects | [uBlock Origin](https://github.com/gorhill/uBlock) — full version |
| Bypassing shortened links (optional) | [Bypass All Shortlinks Debloated](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated) — supported services only |
| Website reputation according to the FMHY community | [FMHY SafeGuard](https://fmhy.github.io/FMHY-SafeGuard/) |
| URL and file reputation across several engines | [VirusTotal](https://www.virustotal.com/) |
| Automated sandbox behaviour reports | [Triage](https://tria.ge/) |
| Additional analysis reports (files and APKs) | [Hybrid Analysis](https://www.hybrid-analysis.com/) — APK reports may rely on Android static analysis |
| Second anti-malware opinion (optional) | [Malwarebytes](https://www.malwarebytes.com/) — manual scan |
| Identifying formats and packers | [Detect It Easy](https://github.com/horsicq/Detect-It-Easy) |
| Comparing file integrity | Built-in SHA-256 utilities |
| Anti-malware protection built into Windows | Microsoft Defender |
| Disposable local Windows environment | Windows Sandbox, if supported |

You don't need all these tools for every download. An ordinary image or PDF doesn't need the same scrutiny as an unknown installer.

---

<a id="niveau-1"></a>

## Level 1 — Quick check / beginner

These checks are done **before downloading** (the file size check is finished just after). They need little technical knowledge and prevent many common mistakes.

<a id="s1"></a>

### 1. Browser protection

#### 1.1 Use uBlock Origin

**Why it matters:** adverts, pop-ups and redirects can lead to fake download pages or unwanted files. FMHY expressly recommends an ad blocker and says the full version of uBlock Origin is significantly more effective than the Lite version.

**Main tool:** [uBlock Origin (official project)](https://github.com/gorhill/uBlock)

#### Installation and browser compatibility

1. Open the official project page.
2. Follow its link to your browser's official extension store.
3. Check that the publisher really is the author of the uBlock Origin project, Raymond Hill.
4. Keep the extension and its filter lists up to date.
5. Leave the default filtering on, unless you understand what a change will do.

For the full version, **Firefox is the recommended browser**. Extension support changes over time. Since Chrome dropped Manifest V2, the full extension is no longer supported there. uBlock Origin Lite, a separate product designed for Manifest V3, is not its equivalent: it's a cut-down version, not the full one under another name. Check the [official uBlock Origin compatibility notes](https://github.com/gorhill/uBlock#installation) before choosing a browser or extension.

#### What uBlock Origin can help limit

- Malicious or misleading adverts.
- Fake download buttons placed in advertising slots.
- Pop-up adverts and some redirect chains.
- Tracking and unwanted third-party requests.
- Requests to domains covered by its active filter lists.

> **Important**\
> An ad blocker is not an antivirus and can't certify that a website or file is safe. Note too that uBlock Origin can stop some redirects to fake downloads, but not all of them.

#### Don't stack general-purpose blockers

Don't use several general-purpose ad blockers at once, unless you have a specific reason and know the possible conflicts. FMHY warns that it can cause things to break. It's best to stick to uBlock Origin for blocking in the browser, rather than adding ad-blocking DNS filters with the same aim.

<a id="s2"></a>

### 2. Source and community reputation

#### 2.1 Check FMHY SafeGuard

**Why it matters:** a website can copy the name, logo and layout of a trusted service. SafeGuard shows reputation information from FMHY while you browse.

**Main tool:** [FMHY SafeGuard](https://fmhy.github.io/FMHY-SafeGuard/)\
**Project and releases:** [FMHY SafeGuard on GitHub](https://github.com/fmhy/FMHY-SafeGuard)

![Preview of FMHY SafeGuard](https://files.catbox.moe/m6njhw.png)

#### How to use SafeGuard

1. Install it through the extension store link on the official SafeGuard page or repository.
2. Go to the website you want to check.
3. Read the status shown in the toolbar.
4. Open the extension window to see the notes or the reasons for a warning.
5. Follow the evidence links if you want to understand why a domain was flagged.

**Understanding the results:**

- **Starred**: FMHY highlights the resource as very good and trustworthy.
- **Safe**: the site is in FMHY's "safe" data. This doesn't guarantee it hasn't been compromised or that users haven't uploaded anything dangerous.
- **Unknown**: no rating found. It doesn't mean "safe".
- **Caution / Potentially Unsafe**: a possible problem has been reported.
- **Unsafe**: FMHY identifies the site as dangerous. Avoid it.

> **Tip**\
> SafeGuard and the unsafe sites page are reputation resources maintained by the community. They're useful clues, not a real-time antivirus scan of every file.

#### 2.2 Check the original publisher

**Why it matters:** a download aggregator or file host isn't necessarily the developer of the software it distributes.

Whenever possible:

1. Identify the real developer or project.
2. Find their official website or repository from an independent, reliable source.
3. Open the developer's releases page.
4. Compare the product name and version.
5. Compare the expected file name and size.
6. Look for a published SHA-256 hash or digital signature.

| Reassuring sign | Warning sign |
|---|---|
| The developer's official releases page | An unrelated mirror claiming to be official |
| Consistent product and version information | A far-fetched version number or inconsistent branding |
| Publisher identity you can confirm independently | Unknown or impersonated publisher |
| Hash published through an authenticated channel | Hash provided only by the suspicious download page |

Popularity, search engine ranking, a polished design or a large number of downloads don't prove you can trust something.

<a id="s3"></a>

### 3. Checking the URL and domain

**Why it matters:** attackers create domains that imitate legitimate services. The name shown in a page title isn't necessarily the domain serving it.

#### 3.1 Identify the real hostname and registered domain

Example:

```text
https://real-site.com/download
```

The hostname is `real-site.com`.

Now compare:

```text
https://real-site.com.malware.net/download
```

The hostname is `real-site.com.malware.net`, but the registered domain is `malware.net`. Having `real-site.com` at the start doesn't make it the official site.

![URL comparison](https://files.catbox.moe/2tl0hf.jpeg)

| Example URL | What to notice |
|---|---|
| `https://real-site.com` | Example of the intended domain |
| `https://real-site-download.xyz` | A different registered domain |
| `https://real-site.com.malware.net` | The domain that controls the address is `malware.net` |
| `https://real-site.com@malware.net` | The hostname, after the `@`, is `malware.net` |
| `https://real-site-com.example.org` | A subdomain of `example.org`, not `real-site.com` |

Some country domains have a suffix in several parts, such as `co.uk`. Don't assume the last two segments always make up the registrable domain.

#### 3.2 Typosquatting

**Why it matters:** a malicious domain can imitate a legitimate one by changing a single character or adding a misleading word.

| Expected example | Suspicious variant |
|---|---|
| `example.com` | `examp1e.com` |
| `example.com` | `examplle.com` |
| `example.com` | `example-download.com` |
| `example.com` | `example-free.xyz` |

Check for:

- Missing or added characters.
- Letters replaced by numbers or look-alike characters.
- Extra hyphens or words.
- Unexpected domain extensions.
- Words such as `official`, `premium`, `free` or `download` added to another domain.

A similar name doesn't prove it's the same owner.

#### 3.3 Punycode and misleading Unicode characters

Internationalised domain names can contain characters from different writing systems. Some look almost identical while having different codes.

For example, the Latin `a` and the Cyrillic `а` are two distinct characters. A misleading domain can use a look-alike character to imitate a well-known brand.

Punycode is an ASCII representation of internationalised domain labels. A Punycode label usually starts with `xn--`.

```text
https://xn--example-placeholder.invalid
```

This is a made-up example, not a real malicious domain.

Check the actual hostname, look closely at unexpected `xn--` labels and compare the domain with the publisher's address, verified independently. Not all internationalised or Punycode domains are malicious; the problem is a misleading resemblance or an inconsistent, unexplained identity.

#### 3.4 HTTPS is not proof of safety

HTTPS protects the connection between your browser and the website. It does **not** prove that:

- The site is run by the organisation it claims to represent.
- The site contains no malware or scams.
- The download is genuine.
- The file is safe to run.

A malicious site can have a valid HTTPS certificate.

#### 3.5 Look closely at redirects and shortened URLs

A redirect sends the browser from one address to another. Be wary of unexpected URL shorteners, advertising domains, fake verification pages, unrelated hostnames, new tabs and pop-ups.

For an ordinary download from a file host, it's best to avoid download pages that open in a new tab or send you to a separate redirect page. Usually, the real download stays on the host's page. It's a useful warning sign, not a universal rule for every legitimate service.

Never assume the first address is the final destination. The preview on hover may only show the initial link, without revealing redirects triggered by JavaScript.

**Optional convenience tool:** [Bypass All Shortlinks Debloated](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated) is a userscript that can automatically bypass some shorteners or skip their countdown and redirect steps. It can save time, but support varies from site to site and it isn't a security scanner. It doesn't prove the destination is trustworthy and doesn't make the final file safe. Some bypasses rely on external services, so a shortened URL may be sent to another service. The project recommends Firefox or Brave, Violentmonkey and uBlock Origin; check its current instructions before installing. Only install it from the official project page, and remember that a userscript can run code on web pages.

<a id="s4"></a>

### 4. Looking at download buttons

**Why it matters:** a page can show adverts that look more like download buttons than the real link does.

This is one of the reasons you need a good ad blocker.

#### 4.1 Spotting fake buttons

Real download links are often small, plain text or discreetly built into the page, while fake ones are often large and brightly coloured, use generic wording such as "Download Now" and sometimes appear several times. Common warning signs:

- Several identical or near-identical **DOWNLOAD** buttons.
- Large, brightly coloured buttons with generic text, such as `Download Now`.
- Flashing banners or buttons placed above the real file information.
- Buttons that open unrelated domains or unexpected tabs.
- Requests to turn on browser notifications.
- Fake CAPTCHAs that lead to an installer or a command.
- Prompts to install a download extension or a particular codec.
- File names or sizes that don't match the page.

![Example of fake download buttons](https://files.catbox.moe/4gjavb.jpeg)

| Fairly reassuring | Suspicious |
|---|---|
| A single, clearly identified file link | Several unrelated download buttons |
| The name matches the file list | Random installer name |
| The destination matches the expected host | Redirect to an unrelated domain |
| Expected file type | Unexpected executable |
| No unexpected pop-ups | Repeated advert tabs |
| Consistent version and size | Contradictory or false information |

#### 4.2 Preview the destination before clicking

For an ordinary link:

1. Hover over the link.
2. Read the preview in the browser's status bar.
3. Look at the hostname, not just the button text.
4. Check that it matches the expected host.
5. Don't click if the destination is unrelated or misleading.

You can also right-click the link, choose **Copy link address** and paste it into a plain text editor to examine it. On mobile, a long press may show a preview of the link.

> **Limitation**\
> A link preview is only a first check. It may not reveal later redirects, scripts or changes made after the page has loaded.

#### 4.3 Refuse fake verification requests

Don't follow instructions from a download page asking you to install a browser update, video player, codec, download manager or extension, unless you've checked independently that the software is really needed and comes from its real publisher. Don't run a command or turn on notifications just to prove you're human.

#### 4.4 Fake Cloudflare checks (ClickFix)

Some malicious pages imitate a CAPTCHA or a Cloudflare Turnstile check, then claim an extra step is needed. Instead of a normal check in the browser, the page may ask you to open **the Windows Run box, PowerShell, Command Prompt or Windows Terminal**, then copy a command, paste it and press Enter. It may also copy text to your clipboard when you click a fake verification box. This manipulation technique is commonly called **ClickFix**. Microsoft has documented campaigns using fake Cloudflare verification pages to push people into running malicious commands.

![Example of a fake ClickFix check](https://files.catbox.moe/trvo2q.jpeg)

**A human verification page should never ask you to run a command on your device.** Don't copy, paste or run any command supplied by a CAPTCHA, download page or pop-up. Don't open a terminal, don't use the Run box, don't turn on notifications, don't install an extension and don't turn off any protection to complete a check. A Cloudflare logo or a familiar tick box doesn't prove the request is genuine.

If you see instructions like these, close the page and give up on the download. If a command has been copied to your clipboard, don't paste it into a terminal or the Run box. If you've already run it, treat the device as potentially compromised and follow the advice in [Reasons to stop immediately](#arret-immediat); ask a trusted adult or a qualified IT professional for help.

#### 4.5 Malicious redirects and fake download pages

Some file hosts and multi-upload services may use ad networks that expose visitors to malicious redirects. A funding model called Pay-Per-Install (PPI) pays distributors for each piece of software installed. Malicious networks can abuse it to spread unwanted or dangerous software.

Clicking a download button can open a pop-up or an unexpected new tab imitating a well-known host. The fake page can reuse the name, title and visual identity of the original file, which makes the download look legitimate when it actually comes from another domain.

A file name is easy to copy and **doesn't prove the file is genuine**. Some campaigns spread information-stealing software, sometimes disguised as Ren'Py games inside archives. In some cases, the fake archives are under 1 GB while the real games are several GB. Treat that gap as a mere clue: legitimate downloads vary, and size alone can't tell you whether a file is malicious. A clean Microsoft Defender scan doesn't prove it's safe either.

**Warning signs:**

- Clicking the button opens an unexpected pop-up or tab.
- The new page imitates a well-known host but uses an unusual or unrelated domain.
- The page shows the expected file name, but the details differ.
- You're offered an unexpected archive, installer or executable to download.
- You have to keep closing advert pop-ups before reaching the real download.

**How to protect yourself:**

- Use a reputable content blocker, such as [uBlock Origin](https://github.com/gorhill/uBlock), and keep its filter lists up to date. Blocking reduces exposure but guarantees nothing.
- If an unexpected page opens, don't download anything from it. Close it and go back to the original page.
- Check the real domain, extension, type and size instead of trusting a familiar logo or name.
- Don't run an unexpected installer or game just because it comes out of an archive with the right name.
- Follow the checks in sections 7 to 12 before opening a downloaded file.

**Other tools and their limits:**

Some download managers can fetch files without loading the host's page or its pop-ups. They don't work with every host, though, and may run into CAPTCHAs or anti-bot protection.

The [Bypass All Shortlinks Debloated userscript](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated), covered in section 3.5, can help you get past pages from supported shorteners. It isn't designed to certify host pages, check downloads or block every malicious pop-up. Don't treat an automatically bypassed link as safe.

DNS filtering can add a layer of protection, but randomly generated pop-up domains and infrastructure that changes often can leave blocklists incomplete. None of these tools replaces a careful check of the source and the file.

> **A note on the source**
>
> Most of the threat information, examples and forum context in this subsection is reworded from the [CS.RIN.RU thread "How to protect against malicious filehosters"](https://cs.rin.ru/forum/viewtopic.php?f=14&t=159345). The example images below are based on the download pages discussed there. The practical advice and extra explanations have been adapted for this guide.

**Example 1 — Fake download pop-up**

![Example of a fake download page](https://i.ibb.co/4gjCgSGw/malware.gif)

*This example shows an imitation download page. A copied file name or a familiar design doesn't prove the download is genuine. [Source](https://cs.rin.ru/forum/viewtopic.php?f=14&t=159345)*

**Example 2 — Legitimate download process**

![Example of a legitimate download process on Buzzheavier](https://i.ibb.co/PvrvTLh8/right.gif)

*This example shows the normal download process. Always check the destination domain and the file details, and don't interact with unexpected pop-ups. [Source](https://cs.rin.ru/forum/viewtopic.php?f=14&t=159345)*

<a id="s5"></a>

### 5. File size and expected content

**Why it matters:** the downloaded file should match what the page says it is.

Say a page advertises a full 40 GB game and gives you a 12 MB file called `Game_Setup.exe`. That's a reason to check, not automatic proof of infection: some legitimate publishers use small online installers that download the rest afterwards. The developer should explain that this is how it works.

A 12 MB ISO image presented as the whole of a 40 GB game would be a much more serious inconsistency.

| Expected download | File received | Assessment |
|---|---|---|
| 4 GB video | 4 GB `.mkv` | Plausible; still check the source |
| Full image of a 40 GB game | Unknown 12 MB `.exe` | Major inconsistency; don't run without an independent explanation |
| PDF document | `.scr` file | Wrong type; stop |
| Audio track | `.bat` file | Wrong type; stop |
| Linux package | Unrelated Windows installer | Inconsistency; investigate |
| Official installer | Different version and different publisher | Check before use |

Check that the size, extension, version, name and publisher's explanations all agree. Size alone won't detect malware.

---

<a id="niveau-2"></a>

## Level 2 — Intermediate check

These checks are done **after downloading, but before opening, installing or running** a file.

<a id="s6"></a>

### 6. Show file extensions

**Why it matters:** Windows can hide known extensions, which lets an executable pass as a video or a document.

For example, the file's real name might be:

```text
Movie_1080p.mkv.exe
```

If Windows hides known extensions, it may show:

```text
Movie_1080p.mkv
```

Enough to fool someone expecting a video.

#### Windows 11

1. Open File Explorer.
2. Click **View**.
3. Choose **Show**.
4. Turn on **File name extensions**.

#### Windows 10

1. Open File Explorer.
2. Click the **View** tab.
3. Tick **File name extensions**.

![Turning on file extensions](https://files.catbox.moe/sxe9rt.jpeg)

#### macOS

1. Open Finder.
2. Click **Finder** in the menu bar.
3. Open **Settings**.
4. Choose **Advanced**.
5. Tick **Show all filename extensions**.

#### Linux

Most Linux file managers show the full name by default. Linux executables don't need an `.exe` extension, so checking the extension isn't enough.

<a id="s7"></a>

### 7. Checking the name and extension

**Why it matters:** the extension is a useful clue to what a file is meant to do, but doesn't prove its real format.

#### 7.1 Common Windows extensions linked to execution

| Extension | What it is / why to be wary |
|---|---|
| `.exe` | Windows executable program |
| `.scr` | Executable format for Windows screensavers; can run code |
| `.bat` | Windows batch command script |
| `.cmd` | Windows command script |
| `.vbs` | VBScript file; can run through Windows scripting components |
| `.js` | JavaScript source code; can run in an associated environment |
| `.ps1` | PowerShell script |
| `.msi` | Windows Installer package |
| `.lnk` | Windows shortcut that can launch a target or pass it arguments |
| `.com` | Old DOS/Windows executable format |
| `.hta` | HTML application that can run scripts |
| `.dll` | Library loaded by another process; not normally a standalone application |
| `.sys` | Windows system or driver file; installing or loading it needs special privileges |

Other platforms also have executable or installable formats:

- `.app` — macOS application.
- `.dmg` — macOS disk image, which can contain applications or installers.
- `.pkg` — macOS installer package.
- `.sh` — shell script.
- `.AppImage` — Linux application format.
- `.jar` — Java archive; some JARs run when launched with Java.

These formats aren't malicious in themselves. The aim is to recognise when a download can run code or install software.

#### 7.2 Double extensions

Examples:

```text
Movie.mkv.exe
Invoice.pdf.scr
Photo.png.cmd
Update.mp4.bat
```

The **last extension** is the one that counts. A name ending in `.exe` is an executable, even if it has `.mkv`, `.pdf` or `.png` before it.

#### 7.3 Documents can contain active content

A document isn't automatically harmless.

| Extension | Good to know |
|---|---|
| `.docm` | Word document that supports macros |
| `.xlsm` | Excel workbook that supports macros |
| `.pptm` | PowerPoint presentation that supports macros |
| `.pdf` | Can contain links, attachments, forms and active content |

Don't enable macros or follow a document's links just because it asks you to. Keep your document reader up to date.

#### 7.4 Extension and real format

Renaming `malware.exe` to `movie.mkv` doesn't turn it into a video. The bytes in the file stay the same.

A format identification tool can compare a file's internal structure with its extension. If the stated type and the detected type don't match, don't open it until the difference is explained.

<a id="s8"></a>

### 8. Archives and compressed files

**Why it matters:** an archive can hold many files, including scripts and installers that its name gives no hint of.

Common archive or image formats include `.zip`, `.rar`, `.7z`, `.tar`, `.gz` and `.iso`.

#### 8.1 Look at the contents before opening anything

1. Check the source and name of the archive.
2. Check that its size is plausible.
3. Use up-to-date archiving software, or your system's viewer, to see the list of files.
4. Look for unexpected executables, scripts, shortcuts or installers.
5. Don't launch any program just because it's in the archive.

Example:

```text
Movie.Collection.zip
├── Movie.mkv
├── Readme.txt
├── Movie_Player_Update.exe
└── Verification_Tool.bat
```

In an archive supposed to contain a film, the unexpected executable and batch script are warning signs. A video shouldn't need a player update supplied inside the archive.

#### 8.2 Password-protected archives

Password protection doesn't prove something is malicious. It can, however, stop some automated scanners from examining the contents because they don't have the password. Some malicious distributors use it for that reason.

Ask yourself:

- Is there a clear reason for the password?
- Does it come from the original source you've verified independently?
- Is the expected content described?
- Are there unexpected executables or scripts?
- Is the site asking you to turn off your antivirus?

Never turn off Microsoft Defender or any other security product just to extract an archive. Keep your archiving software up to date, look at the contents before launching them and avoid extracting a suspicious archive on a machine that holds important files. An abnormally large size after decompression can also point to a "decompression bomb".

<a id="s9"></a>

### 9. VirusTotal: a full guide to scanning

**Why it matters:** VirusTotal submits an item to many security engines and provides extra information about files, URLs and how they're connected. FMHY recommends scanning downloaded software with VirusTotal before installing it.

**Main tool:** [VirusTotal](https://www.virustotal.com/)

VirusTotal can provide:

- Detections for a file from several engines.
- The reputation of a URL or domain.
- File hashes, type and metadata.
- The detection names from each engine.
- Information about related files and infrastructure.
- Behaviour reports, where available.
- Community comments and votes.

> **Info**\
> I strongly recommend reading this [VirusTotal guide](https://clarasguide.valeena.workers.dev/Guides/vtguide/) to understand the basics of how it works and tell a false positive from a real threat.

#### 9.1 Checking a URL

Use a URL report as one reputation clue among others before visiting a website or downloading from it.

1. Open VirusTotal.
2. Select the search or URL submission box.
3. Enter the exact URL you want to examine.
4. Check the hostname and the available results.
5. Look for any "phishing", "malicious" or "suspicious" ratings.
6. Look at the redirects and related information, if available.

**Fairly reassuring results:** no known malicious detections, the expected hostname and no worrying history.

**Worrying results:** rated as phishing or malware, suspicious redirects, known malicious infrastructure or several warnings that agree.

A clean URL result doesn't guarantee the site is safe. A recent or targeted page may have no report, and a site can change after it's been scanned.

> **Privacy warning**\
> Don't submit private links containing login tokens, password reset tokens, personal identifiers, invitation codes or other secrets. A submitted URL may be shared with the security community and VirusTotal's partners.

#### 9.2 Checking a downloaded file

Do this before opening or installing an executable you don't know.

1. Calculate the file's SHA-256 hash using the method in [section 10](#s10).
2. Search for that hash on VirusTotal first.
3. Check that any existing report is for exactly the same hash.
4. Check the date of the report and the file details.
5. Read the detection names, not just the score shown.
6. Open the Relations, Behavior and Community tabs when they're available.
7. Decide by taking into account the source, the file's identity and all the evidence.

If there's no report, you can choose to upload the file. **Don't upload personal documents, private files, credentials, confidential code or copyrighted content you don't have the right to share.** Standard VirusTotal uploads aren't confidential: samples and related information may be shared with its security partners; sample contents may also be made available to eligible premium customers, and reports are shared with its public community. The separate "Private Scanning" product has different terms and doesn't include the multiple antivirus verdicts from partners; don't assume a normal upload is private.

#### 9.3 Understanding the detection score

A report may show `0 / 70`, `3 / 70` or another score. It's the number of engines that detected something out of those that scanned the file. It is **not** a safety percentage, and engines don't use the same methods or labels.

Don't apply a fixed rule like "one detection is fine" or "four detections means it's a virus". There's no universal threshold that reliably separates false positives from real malware.

Instead, look at:

- Which engines detected the file.
- Whether the labels describe the same family or behaviour.
- Whether the detections are generic, heuristic, potentially unwanted software or a specific malicious classification.
- Whether the engines are reputable and independent.
- Whether it's normal for the file to behave that way.
- Whether the source, signature, hash and metadata are consistent.

![Example of VirusTotal detection results](https://files.catbox.moe/z0iio2.jpeg)

A single generic detection may be a false positive, but still deserves a look. Several specific detections that agree are a good reason to reject the file. Don't dismiss a detection just because the download page says it's a false positive.

To learn more about using VirusTotal, see this [VirusTotal guide](https://clarasguide.valeena.workers.dev/Guides/vtguide/) too.

#### 9.4 The Details tab

The Details tab may show:

- The SHA-256 and other hashes.
- The file type and size.
- The date it was first submitted or seen.
- The names it has been submitted under.
- Format metadata.
- Digital signature information, where available.

Things to watch for: a history of names that doesn't fit the advertised product, metadata that doesn't match the file as presented, or an invalid signature on a file that's supposed to be signed.

#### 9.5 The Relations tab

The Relations tab can show links between a file and other files or infrastructure. Depending on the sample and the report, the available sections may include:

- **Execution / resource parents:** files associated with the sample.
- **Bundled or related files:** files found inside the scanned item or associated with it.
- **Dropped files:** files created by the sample during analysis.
- **Contacted IP addresses:** network destinations observed or associated.
- **Contacted URLs and domains:** web addresses associated with the sample.

Example: a supposed offline video player is linked to unrelated executables and suspicious network infrastructure. That inconsistency is enough to stop and investigate.

Not every report has every section. An empty or missing section doesn't prove there's no related activity.

#### 9.6 The Behavior tab

Behaviour information is only available if there's a suitable analysis report. It may describe:

- Processes being created.
- Files being created or modified.
- Changes to the Windows Registry.
- Activity involving services or scheduled tasks.
- Network connections.
- Other system changes.

A normal installer may create its own folder, configuration files and settings specific to the product. These actions aren't suspicious in themselves.

Investigate unexplained persistence, unexpected executable downloads, unrelated processes, attempts to turn off protections, unexpected access to sensitive data or connections to unrelated infrastructure.

A sandbox only sees what happens during its analysis window and in its setup. Malware can delay its activity, detect the sandbox or behave differently on a real device. A quiet report isn't proof of safety.

#### 9.7 The Community tab

The Community tab may contain comments, votes and observations from users. They can shed light on a possible false positive or a known threat, but they can be wrong or out of date. Treat them as supporting information, not evidence.

#### 9.8 Making a decision

**Fairly reassuring signs:**

- The source and publisher have been verified independently.
- The file's product, version, name and real type all agree.
- The hash matches the one published and authenticated by the publisher, if there is one.
- The signature is valid and belongs to the expected publisher, where relevant.
- No reputation or behaviour warning remains unexplained.

**Reasons to reject the file:**

- Several credible engines consistently and specifically report malware.
- The file's behaviour contradicts its stated purpose.
- The sample drops unrelated suspicious executables.
- It contacts infrastructure with a credible malicious reputation.
- The source or publisher can't be verified and important warnings remain unanswered.

> **Zero detections doesn't mean zero risk.**\
> New, modified, targeted or never-before-seen malware may not be detected by anyone. VirusTotal is a source of clues, not a safety certificate.

For more examples, see the [VirusTotal analysis guide referenced by FMHY](https://clarasguide.valeena.workers.dev/Guides/vtguide/) and [VirusTotal's explanation of how it works](https://docs.virustotal.com/docs/how-it-works).

<a id="s10"></a>

### 10. Checking the SHA-256 hash

**Why it matters:** a cryptographic hash lets you compare the exact bytes you downloaded with a reference value published by a trusted source.

SHA-256 produces a 256-bit hash, usually shown as 64 hexadecimal characters.

#### 10.1 Finding a reliable reference hash

Look for a SHA-256 checksum:

- On the developer's official releases page.
- In the project's authenticated code repository.
- In a signed release manifest.
- In an announcement published through a channel you've verified independently.

Don't trust a hash that only appears next to a suspicious download. An attacker who can replace the file can replace the hash too.

#### 10.2 Windows

Open PowerShell and run:

```powershell
Get-FileHash -Path "C:\Users\YourName\Downloads\example.exe" -Algorithm SHA256
```

Compare the `Hash` value with the official SHA-256.

#### 10.3 macOS

Open Terminal and run:

```bash
shasum -a 256 ~/Downloads/example.dmg
```

#### 10.4 Linux

Open a terminal and run:

```bash
sha256sum -- example-file
```

#### 10.5 Reading the result

| Result | Meaning |
|---|---|
| Exact match | The downloaded bytes are identical to the reference file |
| Different hash | The files differ; don't use the download until the difference is explained |
| No official hash | This integrity comparison isn't possible |

A matching hash does **not** prove the file is harmless. It proves it matches the reference. If the reference itself is malicious or compromised, so is the identical download.

<a id="s11"></a>

### 11. Operating system security checks

These are extra defensive checks; they don't replace verifying the source.

#### 11.1 Microsoft Defender and SmartScreen (Windows)

**Why it matters:** Microsoft Defender can detect known malware, and SmartScreen can warn you about unusual or potentially dangerous downloads or applications.

![Windows protection: Defender and SmartScreen](https://files.catbox.moe/m3h4sn.jpeg)

For a downloaded file:

1. Find it in File Explorer.
2. Right-click it.
3. Choose **Scan with Microsoft Defender** (the wording or location may vary depending on your version of Windows).
4. Read the result.
5. Leave real-time protection on.

Don't ignore a SmartScreen warning just because a download site says the file is safe. Check the publisher and reputation first. A warning doesn't necessarily prove something is malicious, but it's a reason to stop and check.

##### 11.1.1 Malwarebytes as a second opinion (optional)

**[Malwarebytes](https://www.malwarebytes.com/)** can serve as a second opinion on top of your usual checks. You still need to leave Microsoft Defender and Windows security updates turned on.

On Windows, Malwarebytes' current comparison says that **Quick Scan** and **Custom Scan** are part of the free offer; **real-time protection** and some other scans need a paid subscription. Available features can change: check the [official free vs paid list](https://help.malwarebytes.com/hc/en-us/articles/49849786059035-Free-vs-Paid-Malwarebytes-Security-features) before relying on any of them.

A careful way to use it: download Malwarebytes from its official website, update it and run a manual scan of the file or folder you want a second opinion on. See [Malwarebytes' instructions for scanning a file or folder](https://help.malwarebytes.com/hc/en-us/articles/34572984219035-Scan-a-file-or-folder-with-Malwarebytes). Look at each detection without assuming every warning is conclusive. A clean result doesn't guarantee the file is safe.

> **Important**\
> In this guide, Malwarebytes is a **manual, optional second opinion**. Keep Microsoft Defender's protection on; don't turn it off to install another scanner, and don't try to run two real-time antivirus programs at once. Microsoft advises against it, as it can harm performance or updates. If you choose a paid product with real-time protection, follow both publishers' current instructions and check which product Windows Security shows as active.

#### 11.2 Gatekeeper (macOS)

Gatekeeper checks downloaded apps, plug-ins and installer packages: developer identity, signature, notarisation and that they haven't been altered. Notarisation means Apple looked for known malicious content at the time; it doesn't guarantee the software is harmless or trustworthy in every respect.

Don't lightly bypass a Gatekeeper warning. Check the developer and source first. See [Apple's instructions for safely opening apps on your Mac](https://support.apple.com/en-us/102445).

#### 11.3 Linux

Avoid running unknown binaries as an administrator, launching unverified shell scripts, installing packages from unknown repositories or changing permissions because an anonymous download page tells you to. Permission to execute is not a mark of trust.

<a id="s12"></a>

### 12. Digital signatures and certificates

**Why it matters:** a valid digital signature can help identify the publisher and show whether the signed file has changed since it was signed.

#### 12.1 Checking a Windows signature

1. Right-click the downloaded file.
2. Select **Properties**.
3. Open the **Digital Signatures** tab, if there is one.
4. Select the signature and open **Details**.
5. Check that Windows says it's valid.
6. Check that the signer is the publisher you expect.

![Digital signatures tab in Windows](https://files.catbox.moe/dxxi6a.jpeg)

| Fairly reassuring | Warning sign |
|---|---|
| Expected publisher name | Unrelated or unexpected publisher |
| The signature is valid | Invalid signature or altered file |
| The certificate chain is trusted | Untrusted or revoked certificate |
| Consistent product identity | The signer doesn't match the advertised product |

An unsigned file isn't necessarily malicious, but an unsigned installer of unknown origin offers fewer guarantees than an expected, properly signed official one. No **Digital Signatures** tab usually means the file has no embedded Authenticode signature to examine.

With PowerShell:

```powershell
Get-AuthenticodeSignature -FilePath "C:\Downloads\example.exe" | Format-List Status,StatusMessage,SignerCertificate
```

A `Valid` status is a useful clue, but still check the signer's identity. A signed program can be malicious, and a valid certificate doesn't prove the publisher's intentions are good.

#### 12.2 Signatures on macOS

On macOS, Gatekeeper checks the Developer ID signature and notarisation of downloaded apps and packages. Passing these checks doesn't guarantee that software will never behave maliciously.

---

<a id="niveau-3"></a>

## Level 3 — Advanced check

These checks are for readers who understand executable formats, reputation reports and the limits of isolation. They aren't needed for every ordinary document or media file.

<a id="s13"></a>

### 13. Static analysis and metadata

**Why it matters:** static analysis examines a file without running it. It can identify its real format and reveal an unusual structure or signs of a packer.

**Main tool:** [Detect It Easy (official project)](https://github.com/horsicq/Detect-It-Easy)

![Detect It Easy interface](https://files.catbox.moe/3kdo7n.jpeg)

Detect It Easy (DiE) is a file identification and inspection tool for Windows, Linux and macOS. It supports PE, ELF, Mach-O, APK, JAR, ZIP and ISO9660 formats, among others. What it can do depends on the file type and the version of the tool.

#### 13.1 What to look at

For supported executable formats, DiE can help identify:

- The file's real format and architecture.
- Clues about the compiler or linker, when detectable.
- The structure and sections of the executable.
- Signatures of recognised packers or protectors.
- Other clues for identifying the format.

#### 13.2 Packed and obfuscated files

A packer transforms or compresses executable content and can make the code harder to examine. UPX, ASPack, Themida and Enigma Protector are common names of packers or protectors.

Packing is **not automatically malicious**. Legitimate commercial software may use protection. An unknown installer with unexpected packing, inconsistent metadata and a source with a bad reputation deserves more suspicion, but no packer result is a verdict on its own.

| Finding | Interpretation |
|---|---|
| Expected type and architecture | Consistent with the advertised program |
| Recognisable publisher and version information | A useful reassuring sign |
| Unknown format | Investigate before opening |
| Unexpected packer or protector | Worth a closer look; not proof on its own |
| Several unrelated anomalies | Greater concern |

Detect It Easy isn't a full antivirus, a verdict engine or a guarantee that every obfuscation technique will be identified. Only download it from the official project repository and the releases linked there.

<a id="s14"></a>

### 14. Dynamic analysis and online sandbox reports

**Why it matters:** static examination doesn't show everything a program does once it's launched. A sandbox (isolated environment) report can record the processes, file activity, Registry changes and network connections observed.

**Main service:** [Triage](https://tria.ge/) — cited by FMHY as an example of a sandbox for suspicious software.

For an ordinary user, the safest thing is to read an existing report rather than run a suspicious file yourself. An online sandbox is no guarantee: the analysis may be incomplete, limited in time or evaded by the malware.

#### 14.1 What a report can show

- Processes launched during the analysis.
- Files created or modified.
- Changes to the Windows Registry.
- Services or persistence mechanisms.
- Network connections and contacted domains.
- Files dropped by the sample.
- Other activity observed on the system.

![Example of a sandbox report](https://files.catbox.moe/qbzq3l.jpeg)

#### 14.2 Reading behaviour in context

**Potentially normal:** an installer creates its folder, writes configuration files, installs the expected dependencies or contacts the publisher's update service.

**Worth investigating:** an application creates unrelated executables, launches processes that have nothing to do with its purpose, sets up unexplained persistence, tries to weaken protections, accesses sensitive data in unexpected ways or contacts unrelated infrastructure.

No single event proves for certain that something is malicious. Consider the stated purpose, the publisher, the source and all the observations together.

#### 14.3 Triage: privacy and terms of use

The free public version of Triage is **not private**:

- Public submissions are visible to other people.
- They can't be deleted.
- Private analysis is a separate business offer.
- Its terms of use forbid, among other things, copyright infringement.

Don't upload personal documents, credentials, private files or confidential material.

Read the [current Triage FAQ](https://sandbox.recordedfuture.com/docs/faq/) before using the service. VirusTotal has its own sharing rules; a standard VirusTotal upload isn't confidential either.

#### 14.4 What should an ordinary user do with a suspicious file?

Don't run it "to see". Rely first on reputation reports and static evidence. If the sample really does need to be run or analysed in depth, leave that to a qualified analyst with a properly set-up environment.

#### 14.5 Analysing Android APKs: Triage and Hybrid Analysis

Scanning an APK with VirusTotal is a useful first step, but it can give false positives, especially for modified apps. Triage and Hybrid Analysis are good sources of extra information. Suspecting a false positive isn't enough to dismiss a detection.

**Triage**

[Triage](https://tria.ge/) supports APK and DEX files. It can analyse compatible Android apps in a virtual environment.

Depending on the analysis, its reports may show network activity, files accessed by the APK and other potentially suspicious behaviour.

**Hybrid Analysis**

[Hybrid Analysis](https://www.hybrid-analysis.com/) is another place to look for analysis reports. Some APK reports rely on Android static analysis, which tells you about the APK without fully testing how it behaves.

It's an extra source of information and verification, after Triage.

**A few things to check**

1. Check the APK's developer and the original source of the download.
2. Check the APK's SHA-256 hash and look for reports on that exact file.
3. Use VirusTotal as an extra reputation check.
4. Look for a Triage report for the APK.
5. Check Hybrid Analysis to round things out.
6. Look at the permissions the APK asks for and keep Google Play Protect on.

> **Remember:** none of these checks guarantees an APK is safe. Public Triage submissions are visible to others and can't be deleted. See section 14.3 before uploading a file.

<a id="s15"></a>

### 15. Local isolation and Windows Sandbox

**Why it matters:** running an unknown program on your everyday computer can expose your personal files, accounts and other devices. Isolation can reduce the risks, but no sandbox or ordinary virtual machine is a perfect barrier.

#### 15.1 Windows Sandbox

Windows Sandbox is a disposable Windows environment, available on compatible editions and hardware. It starts clean and wipes its changes when you close it.

Official documentation: [Microsoft — configuring Windows Sandbox](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-configure-using-wsb-file)

**Important default settings:** according to Microsoft, networking and clipboard sharing are on in the standard configuration. Networking can expose your internal network to untrusted software, and clipboard sharing lets text and files be copied between the host computer and the sandbox.

For defensive isolation, a skilled user needs to understand and configure the environment so as to turn off everything that isn't needed: networking, shared clipboard, mapped host folders, devices and access to personal accounts or data. Mapped folders can expose the host's files to the sandbox. Don't share any folder containing personal or sensitive data.

Windows Sandbox isn't available on every edition or device. Check Microsoft's current requirements. Don't assume the default configuration is cut off from the network.

#### 15.2 The limits of virtual machines

A virtual machine runs a guest system, but it isn't an absolute security barrier. Hypervisor flaws, shared folders, clipboard integration, USB passthrough and network configuration can expose the host or other systems. Malware can also detect virtualisation and change its behaviour.

For an ordinary user, the advice is simple: **don't run a suspicious file locally, even in a virtual machine, just to test it.** Use the available reports or ask a qualified professional. A sandbox is a layer of defence, not permission to trust an unknown download.

<a id="s16"></a>

### 16. Behavioural indicators

When you read a sandbox report, compare what the program does with what it claims to do.

| Observed behaviour | First reading |
|---|---|
| Writes its own configuration | Often normal |
| Creates its own program folder | Often normal |
| Contacts the publisher's verified update server | May be normal |
| Creates unexpected executable files | Investigate |
| Tries to turn off Defender or other protections | Very worrying |
| Accesses sensitive data unexpectedly | Very worrying |
| Contacts unrelated external infrastructure | Investigate |
| Sets up unexplained persistence | Investigate |
| Launches unrelated background processes | Investigate |

Example: a program presented as an offline calculator launches at start-up without explanation, contacts unrelated infrastructure and tries to change security settings. That behaviour doesn't match its purpose. Don't run it on your usual device.

A single event isn't always conclusive. Context and a build-up of independent clues matter.

<a id="s17"></a>

### 17. Checking torrents and multi-part downloads

**Why it matters:** a torrent's popularity and availability don't prove the files are safe or genuine.

#### 17.1 Check where the release comes from

Look for an uploader or release identity you can verify independently, consistent information and credible feedback from the community. A large number of seeders isn't a safety rating. The uploader's reputation is a clue, not proof.

#### 17.2 Look at the file list

Before opening anything, compare the files in the torrent with what the release claims to contain. A video shouldn't unexpectedly need an executable player, a batch script, a command file, a browser extension or an unrelated installer.

#### 17.3 Understanding the infohash

A torrent's infohash identifies its metadata. Comparing it with a trusted reference can confirm you have the right metadata. It does **not** certify that the content is free of malware or that the uploader is trustworthy.

#### 17.4 Check multi-part archives

A multi-part archive may contain files such as:

```text
part1.rar
part2.rar
part3.rar
```

Check that the numbering, names, sizes and release identity are consistent. Look at the contents before launching anything. Watch out for unexpected executables and scripts.

---

<a id="liste-complete"></a>

## Full checklist

Use this as a reference list. **Skip checks that really don't apply to the file type or your situation**, but never ignore an unresolved warning.

### Before downloading

- [ ] Use uBlock Origin (full version where supported).
- [ ] Check the publisher or original source.
- [ ] Check the site with FMHY SafeGuard.
- [ ] Look at the hostname and registered domain.
- [ ] Look for typosquatting and misleading Unicode or Punycode characters.
- [ ] Preview the destination of the download link.
- [ ] Watch for unexpected tabs, pop-ups and redirects.
- [ ] Treat fake host pages and copied file names as warnings.
- [ ] Compare the expected file name, version and approximate size.

### After downloading, before opening

- [ ] Show full file extensions.
- [ ] Check the full name and the final extension.
- [ ] Confirm the file type matches what was advertised.
- [ ] Look at the contents of archives without launching anything.
- [ ] Keep system protections on.
- [ ] Search for the SHA-256 hash on VirusTotal before uploading anything.
- [ ] Read the VirusTotal detections and the available Details, Relations, Behavior and Community tabs.
- [ ] Compare the SHA-256 with a trusted official hash, if there is one.
- [ ] Check the digital signature, where relevant.

### Advanced checks, when justified

- [ ] Use Detect It Easy to identify executable formats and signs of packers.
- [ ] Look into inconsistent metadata or unexpected structures.
- [ ] Read an authorised sandbox report, if there is one.
- [ ] Interpret observed processes, files, Registry changes and network connections in context.
- [ ] Don't upload private or copyrighted content to public analysis services.
- [ ] Don't run a suspicious file on your usual device.

> **You don't need to do every advanced check on every ordinary file. But you do need to resolve important inconsistencies before trusting software that can run code.**

---

<a id="arret-immediat"></a>

## Reasons to stop immediately

These signs mean you should stop the download or installation. If the file hasn't been opened, don't open or extract it; delete it with your usual file manager. If it has already been run, deleting it isn't enough: follow the response advice below.

### Website warnings

- [ ] FMHY rates the domain as dangerous.
- [ ] The site impersonates a trusted publisher.
- [ ] The registered domain has a misleading spelling or brand.
- [ ] The download redirects to a suspicious or unrelated domain.
- [ ] An unexpected advert tab or pop-up opens.
- [ ] A fake page imitates the host or copies the expected file name.
- [ ] The page requires an unrelated extension or permission to send notifications.
- [ ] The page asks you to run a command to verify who you are.
- [ ] The page asks you to turn off a protection.

### File warnings

- [ ] An executable appears where you expected a media file or document.
- [ ] The name uses a misleading double extension.
- [ ] The detected type doesn't match the advertised type.
- [ ] The SHA-256 differs from the authenticated official hash.
- [ ] There's no credible explanation for the size.
- [ ] An archive contains unrelated executables or scripts.

### Reputation and behaviour warnings

- [ ] Several credible engines consistently report specific malware.
- [ ] A sandbox report shows behaviour unrelated to the stated purpose.
- [ ] Unexpected executables are dropped.
- [ ] Network destinations credibly known to be malicious are contacted.
- [ ] Important security warnings remain unexplained.

### Installation warnings

- [ ] The installer asks you to turn off your antivirus.
- [ ] You're told to ignore several independent security warnings.
- [ ] You're asked to run unexplained PowerShell or command-line commands.
- [ ] The installer demands privileges unrelated to what it does.
- [ ] You're asked to install an unknown, unrelated app to continue.

> **Final rule:** never turn off your antivirus, bypass system warnings or run any unexplained command just because a download page tells you to.

#### What if you've already downloaded it?

Don't open it. If you haven't run it, delete it without extracting it. If you've already run a suspicious file, stop using the device for anything sensitive, disconnect it from networks if you suspect it's been compromised and ask a trusted adult or a qualified professional for help. From a clean device, change your important passwords if you suspect your accounts have been compromised. Don't assume that deleting the original installer proves the system is clean.

---

<a id="tableaux"></a>

## Reference tables: safe or risky

These are examples for comparison, not a scoring system. A reassuring sign never cancels out a serious warning.

### Checking the website

| Fairly reassuring | Warning sign |
|---|---|
| Publisher's domain verified independently | Imitated or impersonated domain |
| FMHY Starred / Safe rating | FMHY Unsafe rating |
| Consistent identity and version information | Fake brand or contradictory identity |
| Expected host | Unrelated redirect |
| Normal download process | Misleading adverts or forced downloads |
| Established reputation that can be explained | Documented history of malware or phishing |

### Checking the file

| Fairly reassuring | Warning sign |
|---|---|
| Expected extension and real format | Disguised executable or inconsistent type |
| Plausible size for the advertised content | Unexplained size difference |
| Hash identical to the authenticated official reference | Different hash |
| Expected publisher and valid signature | Unexpected or invalid signature |
| Consistent metadata | Contradictory metadata or unexplained packer |
| No unresolved detections | Specific detections that agree |

### Checking behaviour

| Fairly reassuring | Warning sign |
|---|---|
| Writes the application's expected files | Drops unrelated executables |
| Creates settings specific to the application | Unexplained persistence |
| Contacts the publisher's expected services | Contacts suspicious infrastructure |
| Does what it says it does | Unrelated background activity |
| Asks for the expected permissions | Tries to turn off protections or access unrelated data |

---

<a id="faq"></a>

## Frequently asked questions

### 1. Does zero detections on VirusTotal mean a file is safe?

No. It means the participating engines didn't identify a threat at that moment. New, modified, targeted or never-before-seen malware may not be detected by any of them.

### 2. Is a digitally signed file necessarily safe?

No. A signature helps establish the publisher's identity and the file's integrity, but signed software can be malicious. Check that the signer is the publisher you expect.

### 3. Is a site "Starred" by FMHY guaranteed to be safe?

No. It's a positive recommendation from the community, not a guarantee for every upload, advert, user account or file on it.

### 4. Is an "Unknown" result from SafeGuard dangerous?

Not necessarily. "Unknown" means no matching rating was found. It isn't an endorsement; check the source yourself.

### 5. Why is legitimate software sometimes detected by antivirus programs?

Possible reasons include false positives, unusual packing, installer behaviour or features that look suspicious and need context.

### 6. Are password-protected archives malicious?

Not necessarily. Passwords have legitimate uses, but they can stop some scanners from examining the contents. Check the source and look at the contents without launching them.

### 7. Is HTTPS enough to establish trust?

No. HTTPS protects the connection; it doesn't prove that the site operator or the downloaded file is trustworthy.

### 8. Can an ISO image contain malware?

Yes. ISO is a disk image format, not a guarantee of safety. It can contain executables and installers.

### 9. Can a PDF have malicious content?

PDFs can contain links, attachments, forms and active content. Keep your reader up to date, don't open unexpected attachments and don't follow suspicious links.

### 10. Can I trust a file because it comes from a well-known host?

No. A host can hold uploads from a huge number of users. Check the uploader, the file's identity and its actual contents.

### 11. Is a virtual machine completely safe?

No. Isolation reduces some risks without being perfect. Flaws, shared folders, the clipboard and network configuration can expose the host.

### 12. Which checks matter most for an ordinary user?

In order of priority: the original source, FMHY SafeGuard and the unsafe sites page, uBlock Origin, checking the URL and file name, VirusTotal reputation, the official SHA-256 hash when there is one, digital signatures where relevant, and refusing to run a file while important warnings remain.

### 13. Can a fake download page show the right file name?

Yes. A malicious redirect page can copy the expected name and imitate the original host. Check the domain, type, extension and source; an identical name or logo doesn't prove it's genuine.

---

<a id="vocabulaire"></a>

## Cybersecurity vocabulary

| Term | Definition |
|---|---|
| **Antivirus** | Software designed to detect and deal with malicious programs. |
| **False positive** | A legitimate file wrongly identified as malicious. |
| **Malware** | Software designed to damage, compromise or hijack a system. |
| **Phishing** | Deception aimed at stealing information or access. |
| **Typosquatting** | Creating a misleading domain that resembles a legitimate one. |
| **Punycode** | ASCII representation of internationalised domain labels. |
| **Redirect** | Sending a browser from one address to another. |
| **File name spoofing** | A misleading or copied name that passes a file off as something else. |
| **Pay-Per-Install (PPI)** | An advertising or affiliate model that pays for installations; can be used to spread unwanted or malicious software. |
| **Payload** | Code or content delivered to carry out an action. |
| **Dropper** | A program that installs or releases other components. |
| **Stealer** | Malware designed to collect sensitive information. |
| **Backdoor** | A mechanism that allows unauthorised access. |
| **RAT** | Remote Access Trojan. |
| **Hash** | A calculated value representing the contents of a file. |
| **SHA-256** | A cryptographic hashing algorithm that produces a 256-bit hash. |
| **Checksum** | A value used to compare the integrity of data. |
| **Digital signature** | Cryptographic proof used to verify a file's signer and integrity. |
| **Certificate** | An electronic credential linking a public key to an identity. |
| **PE** | Portable Executable, a common executable format on Windows. |
| **ELF** | Executable and Linkable Format, common on Linux. |
| **Mach-O** | The macOS executable format. |
| **Packer** | A tool or technique that compresses or transforms executable code. |
| **Obfuscation** | Making code or its purpose harder to understand. |
| **Static analysis** | Examining a file without running it. |
| **Dynamic analysis** | Observing software while it runs in an analysis environment. |
| **Sandbox** | An isolated environment used to analyse or test software. |
| **Virtual machine** | A software computer running a guest system. |
| **Persistence** | A mechanism that lets software stay active after a restart or a new session. |
| **C2** | Command and control infrastructure used by some malware. |
| **Registry** | The Windows configuration database. |
| **UAC** | Windows User Account Control. |
| **Infohash** | An identifier derived from a torrent's metadata. |

---

<a id="outils"></a>

## Recommended tools and resources

### Browser protection

**[uBlock Origin](https://github.com/gorhill/uBlock)**\
Use: filtering adverts, tracking and unwanted content. Use the full version in a compatible browser; check the official compatibility notes.

### Getting through shortened links (optional)

**[Bypass All Shortlinks Debloated](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated)**\
Use: a userscript that automatically bypasses some shorteners and their countdown or redirect steps. Support varies; it's a convenience tool, neither an anti-malware scanner nor a guarantee about the destination. The project recommends Firefox or Brave, Violentmonkey and uBlock Origin. Some bypasses use external services: read the current documentation and weigh what it means for your privacy before installing. Userscripts can run code on web pages; only install them from the official project page.

### Reputation according to the FMHY community

**[FMHY SafeGuard](https://fmhy.github.io/FMHY-SafeGuard/)**\
Use: website ratings and reputation information from FMHY.

**[FMHY — Unsafe Sites](https://fmhy.net/unsafe)**\
Use: community references on dangerous or harmful sites.

### Website and file reputation

**[VirusTotal](https://www.virustotal.com/)**\
Use: URL and file reputation analysis across several engines. Standard uploads aren't confidential.

### Automated sandbox reports

**[Triage](https://tria.ge/)**\
Use: automated analysis of suspicious files and links. Free public submissions are visible to others and can't be deleted; follow the terms of use.

**[Hybrid Analysis](https://www.hybrid-analysis.com/)**\
Use: additional analysis and sandbox reports, including for APKs. Some APK reports rely on Android static analysis; this isn't a full test on a real device. Check the sharing options before uploading anything.

### Static file identification

**[Detect It Easy](https://github.com/horsicq/Detect-It-Easy)**\
Use: identifying formats, executable structure and packers. It isn't an antivirus.

### Operating system security

**[Microsoft Defender](https://www.microsoft.com/en-ca/windows/comprehensive-security)**\
Use: anti-malware protection and file scanning built into Windows.

**[Malwarebytes](https://www.malwarebytes.com/)**\
Use: optional manual second opinion. On Windows, the current free offer includes Quick Scan and Custom Scan; real-time protection is paid. Keep Defender on and check the current list of features.

**[Windows Sandbox documentation](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/)**\
Use: a disposable Windows environment on compatible editions and hardware. Check the default network and clipboard settings before relying on the isolation.

## The final principle

> **If in doubt, don't run it**\
> Trust evidence, not appearances. No scan, site label, hash or signature can guarantee on its own that a file is harmless.

A responsible check doesn't rest on a single antivirus score, a single trusted site, a single browser extension or a single digital signature. It combines source reputation, URL checking, file identification, cryptographic verification, antivirus results and behavioural clues.

When the evidence is inconsistent or suspicious, the right choice is not to open the file, to delete it and to run a security scan. If it has already been run, deleting it isn't enough: follow the [response advice](#arret-immediat).

---

<a id="sources"></a>

## Sources and further reading

The recommendations below were checked against the online pages available as of 20 November 2026. FMHY lists, browser compatibility and online service rules can change; check the source before relying on a detail.

**Main references**

- **[FMHY](https://fmhy.net/)** — community recommendations, download safety resources and trusted site references.
- **[Ask Leo!](https://askleo.com/)** — practical explanations about online safety and downloads.
- **[Malwarebytes Labs](https://www.malwarebytes.com/blog)** — cybersecurity research and threat explanations.
- **[VirusTotal](https://www.virustotal.com/)** — file and URL analysis tools, and documentation.
- **[Microsoft Learn](https://learn.microsoft.com/)** — official Windows technical and security documentation.
- **[Google Safe Browsing](https://safebrowsing.google.com/)** — information on website safety and protection against threats.
- **[CS.RIN.RU](https://cs.rin.ru)** — Steam Underground Community

### Official documentation for tools and platforms

- [uBlock Origin — official project and installation notes](https://github.com/gorhill/uBlock)
- [Bypass All Shortlinks Debloated — official project](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated) — supported shorteners, requirements and notes on third-party services.
- [Violentmonkey — official userscript manager](https://violentmonkey.github.io/)
- [uBlock Origin — Manifest V2 compatibility in Chrome](https://github.com/gorhill/uBlock/wiki/About-Google-Chrome's-%22This-extension-may-soon-no-longer-be-supported%22)
- [VirusTotal — how it works](https://docs.virustotal.com/docs/how-it-works)
- [VirusTotal — Private Scanning and how it differs from standard uploads](https://docs.virustotal.com/docs/private-scanning)
- [Triage — FAQ, public submissions and terms of use](https://sandbox.recordedfuture.com/docs/faq/)
- [Detect It Easy — official GitHub project](https://github.com/horsicq/Detect-It-Easy)
- [Microsoft — Get-FileHash](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash)
- [Microsoft — configuring Windows Sandbox](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-configure-using-wsb-file)
- [Microsoft Security Blog — ClickFix and fake CAPTCHA pages](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/)
- [Microsoft Security Blog — TerminalFix and fake Cloudflare checks](https://www.microsoft.com/en-us/security/blog/2026/08/28/terminalfix-campaign-deploys-reverse-tunnel-through-multistage-intrusion/)
- [Microsoft Support — antivirus and anti-malware software FAQ](https://support.microsoft.com/en-us/defender/antivirus-and-antimalware-software-faq)
- [Malwarebytes — free and paid features](https://help.malwarebytes.com/hc/en-us/articles/49849786059035-Free-vs-Paid-Malwarebytes-Security-features)
- [Malwarebytes — scanning a file or folder](https://help.malwarebytes.com/hc/en-us/articles/34572984219035-Scan-a-file-or-folder-with-Malwarebytes)
- [Hybrid Analysis — official analysis service](https://www.hybrid-analysis.com/)
- [CrowdStrike — sample upload documentation (supported formats, including APK)](https://developer.crowdstrike.com/api-reference/collections/sample-uploads/)
- [CrowdStrike Falcon Sandbox integration — Android static analysis environment](https://xsoar.pan.dev/docs/reference/integrations/crowd-strike-falcon-sandbox-v2)
- [Google — Play Protect for Android](https://support.google.com/android/answer/2812853?hl=en-GB)
- [Android Developers — app signing](https://developer.android.com/studio/publish/app-signing)
- [Apple — safely opening apps on your Mac](https://support.apple.com/en-us/102445)
- [Clara's VirusTotal guide](https://clarasguide.valeena.workers.dev/Guides/vtguide/)

Credit goes to the original sources, researchers and contributors. This document is an **independent** educational compilation, with no official affiliation with the resources cited.

---

*This guide provides educational information and doesn't guarantee that any website, download or application is safe. Check the references and tool documentation again when you use them.*

---

[Back to top](#haut)