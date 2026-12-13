---
title: How far do you trust a prebuilt AUR binary?
date: '2026-09-27'
sources:
  - url: https://www.reddit.com/r/archlinux/comments/1wrpgmz/is_chaotic_aur_usable/
    date: '2026-09-27'
  - url: https://www.reddit.com/r/archlinux/comments/1wrpgmz/is_chaotic_aur_usable/pchx8nv/
    date: '2026-09-28'
---
I had been on CachyOS for a month. It was my first Linux distro. Then I got the itch to move to vanilla Arch.

The problem was the laptop, not Arch. A lot of what I use comes from the AUR, and a lot of that needs compiling. Compiling is the slowest thing this machine does. CachyOS handed me a lot of prebuilt binaries, and moving to Arch meant giving that up.

That's how I ended up asking about Chaotic AUR, and the question underneath it: can I trust it?

## What I was actually asking

I use paru, and out of habit I read the PKGBUILD before I build something. If it's a niche package I'll look at the source too, when there is source to look at. That habit is the only check I have.

With a prebuilt binary the check is gone. I get a package I can't read, built from a PKGBUILD I didn't see, by people I've never met. So I asked it directly: does Chaotic AUR do something malicious, or is it legit? And do the maintainers look at PKGBUILDs and keep malware-looking packages out, or is it just a CI/CD pipeline running on its own?

The other half of the question was practical. Does it have all the packages or only a subset, and does it rebuild automatically so I get the latest version, or do I have to wait a bit?

## The part that made it urgent

I'm in school. I don't want to spend a week troubleshooting a package manager. A friend had broken his Ubuntu package manager the same way, and I had seen what that costs him. So this wasn't an abstract question about trust on the internet. If I got it wrong I'd be fixing it on the laptop I need for schoolwork.

I also asked how linux-zen compares with the CachyOS kernel. That's a separate question and I'm not going to answer it here.

## Where it landed

The thread cleared a lot of my questions and I said so at the time. What I'm not going to do is write the answers down here as if I had verified them myself, because I didn't. I read replies from people who understood how those repos get built better than I did, and I made a decision on that.

Which is probably the honest answer to the title. I trust a prebuilt binary about as far as I trust the people explaining how it gets built. That is a lower bar than reading the PKGBUILD myself, and it's the bar I actually have.
