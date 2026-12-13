---
title: From Hyprland to MangoWM on 4 GB
date: '2026-12-13'
sources:
  - url: https://www.reddit.com/r/unixporn/comments/1yjr0hn/hi_this_is_my_first_rice_mangowm/
    date: '2026-12-13'
  - url: https://www.reddit.com/r/linuxquestions/comments/1re77el/help_me_pick_a_distro/
    date: '2026-02-25'
---
I switched from Hyprland to MangoWM on my 4 GB laptop. The number I cared about was idle RAM: I used to see about 1.5 GB, and with the new setup I was seeing around 800 to 900 MB. That's what I saw on my machine, not a benchmark for either compositor. On 4 GB, though, it's enough of a difference to care about.

## My first rice I actually made myself

The other reason I wanted to post it was that this was my first rice I put together myself. On previous setups I used to vibe-code the config. I don't think that's a good way to learn how your own desktop works. If the point is to make it yours, it helps to know which part does what.

I stayed on Arch. MangoWM handles the windows and Mangobar is the bar. I made a custom Gruvbox edit for the colors and used swaybg for the wallpaper and swaylock for the lock screen. Kitty is my terminal, and Neovim with LazyVim is my editor.

The nice part of listing the pieces separately is that "my desktop" stops sounding like one giant config. If I want to change the bar, I know where to look. If I want to change what happens when I lock the screen, that's a different piece. When I posted the rice, I still had to gather those dotfiles into one place.
