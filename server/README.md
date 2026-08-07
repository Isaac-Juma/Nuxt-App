# This is The Server that handles all requests and Interactions from the client

## My Intention is to make this software very flexible and replaceable withou affecting the Client side

**Key Design Goal:** The backend implementation (e.g., switching from WordPress to a custom Node.js service) can be changed or swapped without affecting the Client-side application.

## Directory Structure

```text
SERVER-FOLDER/
├── API/                      # Main entry point for all API requests
│   ├── WordPress/            # Legacy/Current PHP Backend Integration
│   │   ├── Controllers/      # Logic handlers for specific domains
│   │   │   ├── GoalController/   
│   │   │   │   └── GoalController.php  # Handles user goal actions (CRUD)
│   │   │   └── JournalController/
│   │   │       └── JournalController.php # Handles user journaling actions
│   │   └── ...
│   └── Node/  Z+—               # Native Node.js API Operations
│       └── ...