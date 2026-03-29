# Simple Blog CLI

A simple command-line blog application built with Node.js.

## Features

- **Create Posts** - Add new blog posts with title and content
- **View Posts** - Display all posts with IDs, titles, and content
- **Delete Posts** - Remove posts by ID
- **Interactive Menu** - Easy-to-use command-line interface

## Installation

No external dependencies required. Ensure you have Node.js installed.

## Usage

Run the application:

```bash
node blog.js
```

Follow the menu prompts to create, view, or delete posts. Choose "Exit" to quit the application.

## How It Works

- Posts are stored in memory during the session
- Each post is assigned a unique ID
- Data is lost when the application closes (no persistence)
