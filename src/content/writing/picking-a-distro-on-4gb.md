---
title: Picking a distro for a 4 GB Celeron laptop
date: '2026-02-25'
sources:
  - url: https://www.reddit.com/r/linuxquestions/comments/1re77el/help_me_pick_a_distro/
    date: '2026-02-25'
  - url: https://www.reddit.com/r/LinuxUsersIndia/comments/1re77pd/help_me_pick_a_distro/o7gp3gk/
    date: '2026-02-26'
---
In February I asked Reddit to help me pick a distro. The laptop it was for has 4 GB of RAM and an Intel Celeron with two cores at 2.4 GHz. I'm in high school and I write code on it.

What pushed me was Windows. I had customised it heavily and it still sat at around 2.34 GHz on idle. I was tired of fighting it.

## What I asked for

I put my requirements in a list, which in hindsight was the useful part:

- Stable
- Customisable
- Tiling window manager support, not community-only
- Good community support
- Under 1 GB of RAM. I wrote it as "1 ghz" in the original post, which tells you how much I knew then.
- Dual boot with Windows
- Easy install from an ISO

I also couldn't decide between Wayland and X11, and I had three candidates in mind: Fedora i3, Sway, and Linux Mint XFCE. The thing I kept coming back to, past the list, was that the WiFi and the trackpad had to work nicely. That sounds like a small requirement until it's your only computer.

## What I picked, and why

Fedora Sway. I write a lot of code and Fedora is one of the most bleeding edge distros, so that covers the software I want. Sway gave me the trackpad support I was after, and the install was easy.

Then I went back and forth one more time. I had wanted to go with Omarchy, but I didn't want the pain: I could have ended up with WiFi driver problems and trackpad problems too. I was on Fedora Sway, it was reliable, and as a high schooler, if the computer breaks then I'm the one who broke it. I could mess up the bootloader and then not be able to get into Windows at all.

So my final answer was the boring one. Not the most interesting distro anyone suggested. The one where the chance of me losing my only machine was lowest.

One more thing worth saying: people had told me the Linux subreddit was toxic, and maybe some of it is, but that thread was a nice experience. That's not what I expected from asking a question with seven requirements in it.
