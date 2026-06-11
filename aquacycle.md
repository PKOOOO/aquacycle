
AQUACYCLE
Rainwater Harvesting & Recycling Awareness Platform
Project Documentation — Student Slide Guide

TechKidz Africa  |  2026

1. Project Overview

AquaCycle is a web-based awareness platform focused on rainwater harvesting and recycling. The site educates the public about sustainable water management practices — explaining why collecting rainwater matters, how recycling water reduces waste, and what communities can do to make a difference.

The platform goes beyond a simple informational website. It includes a smart AI chatbot that visitors can interact with to ask questions about water conservation, get practical tips, and learn about rainwater systems — all in a conversational, easy-to-understand way.

Project Name
AquaCycle
Purpose
Rainwater harvesting & recycling awareness
Primary Audience
General public, students, communities
Key Feature
AI-powered chatbot for interactive learning
Built With
Next.js, Neon PostgreSQL, Vercel AI SDK, Clerk Auth, prisma

Why AquaCycle?
    • Water scarcity is a growing global challenge, especially in Africa
    • Many communities waste rainwater that could be harvested and reused
    • Awareness is the first step — people need accessible, clear information
    • An AI chatbot makes learning interactive and available 24/7

2. Goals & Objectives

AquaCycle is built around three core objectives:

Educate
    • Provide clear, accurate information about rainwater harvesting techniques
    • Explain the environmental and economic benefits of water recycling
    • Use simple language so all age groups can understand

Engage
    • Allow users to ask questions through an AI chatbot (like ChatGPT)
    • Give personalised responses to individual questions
    • Make learning about water conservation fun and interactive

Empower
    • Give communities practical steps they can take to start harvesting rainwater
    • Build a dashboard where registered users can track their learning journey
    • Create a space for continued learning and community awareness

3. Website Features

3.1  Public Area (No Login Required)
Anyone who visits the website can access:

    1. Home Page — Introduction to AquaCycle, mission statement, and call to action
    2. About Page — What rainwater harvesting is, why it matters, and how recycling works
    3. Information Pages — Articles, guides, and tips on water conservation
    4. Contact / Awareness Resources — Links and downloadable content

3.2  User Authentication
To access the chatbot and personal dashboard, users must sign in using their Google account. This is handled securely by Clerk — a trusted authentication service. The process is:

    5. User clicks Sign In
    6. Google login popup appears
    7. User selects their Google account
    8. They are redirected to their personal Dashboard

3.3  AI Chatbot (After Login)
The chatbot is the heart of AquaCycle. It is powered by the Vercel AI SDK and uses a Claude language model. Once logged in, users can:

    • Ask any question about rainwater harvesting or water recycling
    • Get instant, accurate, conversational answers — just like ChatGPT
    • Go back and read previous conversations (chat history is saved)
    • Learn at their own pace, asking follow-up questions freely

3.4  Personal Dashboard (After Login)
    • View all past chat conversations
    • See a personalised welcome with the user's name and Google profile picture
    • Access saved resources and water conservation tips

4. Technologies Used

AquaCycle uses modern, professional-grade technologies. Here is a breakdown of every tool used and what it does:

Category
Technology / Tool
Purpose
Framework
Next.js
Builds the full website — pages, routing, and server logic
Styling
Tailwind CSS
Makes the website look clean and professional quickly
AI Layer
Vercel AI SDK
Connects the chatbot to the AI model (like ChatGPT)



Authentication
Clerk
Handles Google login securely — no password needed
Database
Neon PostgreSQL
Cloud database that stores chat history and user data



Deployment
Vercel
Hosts the live website so anyone can access it online

Technology Explanations (Simple Version)
Next.js
Think of Next.js as the blueprint of the house. It controls every page on the website, handles navigation between pages, and runs server-side code that the user never sees but is essential for the site to work properly.

Clerk
Clerk is the gatekeeper. It manages who is allowed to access the dashboard and chatbot. When a user signs in with Google, Clerk handles all the security checks. We never store passwords ourselves — Clerk does it safely.

Neon PostgreSQL + Prisma
Neon is a cloud database — like a giant organised spreadsheet stored online. Prisma is a translator that lets our JavaScript code talk to that database. Every time a user sends a chat message, it gets saved here.

Vercel AI SDK
This is the bridge between our website and the AI brain (Claude). When a user types a question, the SDK sends it to Claude and streams the answer back in real time — character by character, just like ChatGPT.

Vercel (Deployment)
Vercel hosts our website on the internet. It is made by the same team that created Next.js, so they work perfectly together. Every time we update the code on GitHub, Vercel automatically deploys the new version live.

5. How the Website Works

Here is the step-by-step journey of a typical user visiting AquaCycle:

1
User visits aquacycle.vercel.app in their browser
2
They read the Home, About, and Information pages (no login needed)
3
They click Get Started or Chat with AquaBot
4
Clerk shows a Google Sign-In popup
5
User selects their Google account — they are now logged in
6
They are redirected to the Dashboard
7
They open the Chat page and type a question about rainwater
8
The question is sent to the Vercel AI SDK on the server
9
The AI SDK sends the question to Claude (AI model)
10
Claude generates an answer and streams it back to the user
11
The conversation is saved to Neon PostgreSQL via Prisma
12
The user can come back later and read their chat history



Presentation Tips for Students
    • Keep each slide to a maximum of 5 bullet points
    • Use large fonts — at least 24pt for body text, 36pt for titles
    • Use images and icons — they communicate faster than text
    • Practise your presentation out loud at least 3 times before the day
    • Every team member should present at least one slide
    • If you have a live demo, test it on the actual presentation computer beforehand

8. Glossary — Key Terms Explained

These are important technical words you will use in your presentation. Make sure every team member understands them.

Term
Simple Explanation
Next.js
A framework for building websites with React. It handles routing, pages, and server-side code.
Framework
A ready-made set of tools and rules that helps you build something faster than starting from scratch.
Vercel AI SDK
A toolkit that makes it easy to connect your website to AI models like Claude or ChatGPT.
AI Chatbot
A computer program that can have a conversation with you, powered by artificial intelligence.
Claude
The AI model made by Anthropic. It is the brain behind the AquaCycle chatbot.
Clerk
A service that handles user login and authentication so we do not have to build it ourselves.
Authentication
The process of verifying who a user is — confirming their identity before giving access.
PostgreSQL
A powerful, open-source relational database. Data is stored in organised tables.
Neon
A cloud-hosted version of PostgreSQL. You access it online without installing anything locally.
Prisma
An ORM (Object-Relational Mapper) — it lets you interact with a database using JavaScript instead of raw SQL.
Database
An organised digital storage system where data (like chat messages and user info) is saved.
API
Application Programming Interface — a way for two software programs to talk to each other.
Deployment
Publishing your website to the internet so other people can visit it from anywhere.
Vercel
A hosting platform that makes it easy to deploy Next.js websites. It automatically updates when you push new code.
Dashboard
A personal area inside the website, only accessible after logging in, showing user-specific content.
Rainwater Harvesting
The process of collecting and storing rainwater for later use instead of letting it run off.
Water Recycling
Treating and reusing water that has already been used, reducing waste and demand on freshwater sources.

9. Team Checklist

Use this checklist to make sure your team is ready for the presentation:

Slides Checklist
    • All 13 slides completed with correct content
    • Slide design is consistent (same colours, fonts, and layout throughout)
    • No spelling mistakes — proofread everything
    • Images and icons are used on most slides
    • Live demo slide or QR code included

Technical Checklist
    • AquaCycle website is deployed and accessible online
    • Google login works correctly
    • AI chatbot responds to questions properly
    • Chat history is saved and visible in the dashboard
    • Website works on both mobile and desktop

Team Presentation Checklist
    • Every team member knows which slide they are presenting
    • Each person has practised their part at least 3 times
    • The team has done a full run-through together
    • You can explain every technology in simple terms without reading from the slides
    • You are ready to answer audience questions


Good luck, team! Build something that makes a difference.
TechKidz Africa  |  AquaCycle Project  |  2026