# Command

## npm init -y = package.json

## npm install -D typescript @types/node tsx = node_modules + package-lock.json

## npx tsc --init = tsconfig.json

## npm install express 

## npm install -D @types/express


# Scripts
## npm run dev = run file ts direct  (tsx watch src/server.ts)
## npm run build = translate every ts to js in dist folder (translate only ) (tsc)
## npm run start = production -> run js in dist folder with Node.js  (node dist/server.js)




# Notes 
## If something is a type, you must write type before it when importing it, such as Request and Response .

## import {z} from "zod" ; // Named Import
## import z from "zod"  // Default Import 




user-validaton.ts
       ↓
     Rules
       ↓
users.ts
       ↓
    Mock Data
       ↓
safeParse(Users)
       ↓
   ┌──────────────┐
   │              │
   ↓              ↓
true          false
