---
title: Is LLVM the right place to start learning compilers?
date: '2026-11-03'
sources:
  - url: https://www.reddit.com/r/teenagersbutcode/comments/1xl5isl/i_find_it_funny/19s2l6amd41pd/
    date: '2026-11-03'
---
Maybe it's just me, but I wouldn't start with LLVM if my main goal was to understand how a compiler works. I'd start by asking which part I want to learn. If it's how to turn the source text into a program the computer can run, I'd rather write more of that pipeline myself at least once.

## What I'd want to build myself

A frontend has plenty to do: it has to read the source, work out its structure and check what the program means. If you use LLVM, your compiler can hand the program off in LLVM's intermediate representation. LLVM can then do much of the work of optimising it and generating machine code. That's useful, but it's also the part I'd miss getting to build myself if I started there.

I wrote the first version of my language's compiler in C, with an architecture broadly similar to GCC's. Then I bootstrapped it. In this context, bootstrapping is about getting the compiler to the point where it can build a version of itself. That was the route I took, not a requirement for somebody writing their first compiler.

## When LLVM makes sense to me

If I'm trying to get a serious language project working, I don't see a problem with using the LLVM toolchain. If what I want is to learn parsing or type checking, using an existing backend can help me get straight to that. I'd only push back if the bit I was trying to learn was the bit I was handing off.
