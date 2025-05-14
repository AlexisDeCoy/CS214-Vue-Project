[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=19494115)
# Final-Project

In this final project you will enhance the PAs we've been working on all semester. Your code must have features that are objective improvements on the current PA codebase and functionality. These updates must demonstrate thoughtful design and contribute meaningful value to the project.

Refer to the grading rubric on Canvas for detailed evaluation criteria.

## Submitting Your Work

All work must be pushed to the main branch of this repo by the Final Project due date. Your work includes:
* Your own motivation, tasks, and how to run your code in this README
* Your code
* Your demo video 
* A retrospective on this final project

A link to your repo and the demo video must be submitted to Canvas by the due date.

# Motivation
Nearly all of my prior development projects were done independently, and they are certainly a point of pride for me. However, I wasn't able to get any experience with many of the tools necessary to work effectively in a team environment. A primary focus for this course was **best practices**, and my goal was to take those learnings and apply them towards the type of project that I've done before.

I was able to complete this project quickly and efficiently, thanks in large part to the application of those new skills. I am hesitant to make any bold claims about how I'm going to "take this knowledge and apply it to all of my previous projects", since that is a serious undertaking and may not happen at all. But I have come to appreciate many of the tools that come with standardization, and I hope to continue including and adapting these implementations as time goes on.

# Tasks
- Adapt existing Java code into JavaScript.
- Design a Vue framework to provide a visual interface for the project.
- Implement the Spotify API to retrieve metadata for the songs.
- Create additional functionality to further improve the UX.

### Adapting to JavaScript
I have the most experience working with JavaScript, so the process of adapting from Java was relatively easy. Most of the logical/structural principles translate near directly. A majority of the time spent working on this task was dedicated to adjusting to the syntactic differences, primarily with variable declaration and functional programming methods. Throughout, I was able to take advantage of JavaScript's greater flexibility to streamline many of the preexisting methods. Although this did result in a few cases of extended chaining, I don't believe this proved any significant damage to the readability, and was a worthwile tradeoff in terms of cleanliness and simplicity. 

### Framework Design
While I have come to understand that the general populous is not the biggest fan of Vue, there are a number of elements that I find appealing. Unlike Angular and even React, Vue is simple and lightweight. Unlike with some other frameworks, I'm consistently able to make use of most of the features Vue provides, without feeling like there is a looming shadow of other options that are either out of scope or beyond my understanding. I believe it is one of the best frameworks for solo and short term projects. 

In the latter half of last year, I began a somewhat similar project to this, which also used Vue and Tailwind. It unfortunately proved to be more than I could manage in the timeframe that I had allocated, so the project went unfinished. But I was able to salvage some of the css and component structure to use as a starting point for this project. Many of the design decisions for this project originated there, and have since undergone many more evolutions. 

Much of the design is inspired by tabs, whether they be on a browser or on the top of a file folder. A similar origin can be said of the collapsible components, such as those found on the left (usually) of the file explorer. I also tried to use color somewhat sparingly, as the song/user detail pages have a significant amount of color in their own right, due both to the album covers and the review scores. I'm pretty happy with how it turned out. 

### Spotify API
During one of the last lectures, the topic of APIs was covered, including the Spotify API. Since I have worked with APIs before, I decided this project was the perfect opportunity to get more experience. I hadn't previously worked with any APIs that required authorization, so that was a bit of a challenge, but the process was altogether fairly easy to integrate with the data initialization that was already part of the Java code. 

### Additional Features
On top of adding a fully interactive web interface, I created a few other features to further improve the experience. The two I believe provide the greatest benefit are sorting and searching. I was able to use Vue composables, which are functions that integrate Vue reactivity, to make these happen. In both cases, I was able to link an input state, sort type and search input, to an output state that either filtered or ordered the songs according to those inputs. Given that the current dataset includes over 70 songs, both of these proved beneficial to improving site traversal.

# Technical Details

### Primary Technologies
- node.js - v22.14.0
- npm - v11.1.0
- tailwindcss - v4.1.6
- eslint -  v9.26.0
- vite - v6.3.5
- vue - v3.5.13

### How to Compile and Run
After cloning the repo, the following commands can be run (in the project root folder) to show a preview of the client environment, which runs over localhost. Note that node.js and npm are both necessary in order to run the commands. Additionally, my API keys are not included as part of the repo, but can be added to a `.env` file in the root folder with variables titled `VITE_CLIENT_ID` and `VITE_CLIENT_SECRET`.

```
npm install
npm run dev
```

I'm unsure if these will be included automatically as part of the configuration, but you may also need to run:

```
npm install tailwindcss @tailwindcss/vite
npm install --save-dev vite-plugin-node-polyfills
```

# Retrospective

### What went well?
The most successful and personally educational aspect of this project was integrating a more traditional OOP structure into a frontend format. While I've always made use of a class-esque structure, insofar as isolating data structures and creating instances, I've never really offloaded methods onto them, and it was quite helpful. I wish I had tried it earlier.

I think the file structure for this project came out pretty nicely too. For a first attempt, the way I combined MVC with the structure that I already had from the PA was fairly effective. It's approaching the size where I need use subfolders (which will likely happen as I begin to develop the additional functionality mentioned at the bottom), but throughout development it was easy to navigate.

I'm also very happy with how the design worked out. I try to make each of my projects with a consistent visual theme, and I think I was pretty successful. It was challenging to balance the quantity of color found on the Song and User detail pages with the lack of it on most of the other areas. I may also try doing some album art color sampling so that I can remove the pink accent altogether, but that's not something I've done before and was certainly not in the scope of the past few weeks.

### What could be improved?
In a more general sense, there are many aspects of the program that I would like to direct my attention towards. I think that this will likely become my summer project; I don't have any other ideas that are immediately pressing, and I have a good start on this one already. A thorough but certainly non-exhaustive list of some improvements/additions I've come up with can be found below.

Relative to the code itself, there's certainly a few ways in which I can improve. Since this is my first time enforcing a more rigid (but not that rigid) class based structure, I can 'feel' that there are areas that should be offloaded to classes or further simplified, although I haven't identified them yet. For fullstack, I'm sure there are many things that I can also migrate to the backend. Since this project operates solely on the client level, the browser gets left with a lot of heavy lifting. 

Tailwind is a wonderful tool, but it almost makes it too easy to freestyle design. Whereas more traditional css is a bit easier for enforcing design consistancy - all in an effort to avoid a main css file that's miles long - you can slap shorthand style classes onto elements with tailwind and get immediate changes. However, those changes come on an element by element basis. There are many areas throughout that share styles but are not standardized, and I'd like to use tailwind themes and some more flexible css classes to mitigate one-off changes. But let it once again be said that tailwind is great, despite these critiques I'm very happy that I don't have to go in and overhaul every stylized component like I would using Bootstrap.

# Next Steps
- Since I used a singular dataset, there weren't ever any cases where I ran into the type of exceptions that can be found in the PA. When adding other features, I'd like to make sure that these become integrated. It should also be noted that I didn't 'try' to break it, so maybe I just missed them.
- I didn't get the chance to explore TDD tools for JavaScript, so I'd like to learn more about the options available and try them out.
- I want to add log/reg functionality so that users can create their own accounts and make reviews.
- The Spotify API has search functionality, so I'd like to add an option to search for and add additional songs to the dataset.
- The performance on the Recommendations page is pretty clunky, so I want to add pages to separate the songs into smaller subsets that put less strain on the browser. 
- Creating a backend/database would also help improve preformance on the client side and allow for persistent data.
- I'd like to make a mobile friendly version, desktop is currently the only format available.
- I need to validate/ensure compatablility on other browsers. The browser I used during development was Microsoft Edge, which tends to be more lenient than others, such as Firefox and Safari.
- Deployment
