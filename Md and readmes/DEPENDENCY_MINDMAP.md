# 🧠 Project Dependency Mindmap

This visual graph focuses **only** on the core game files, the story files, and the minigame dependencies, stripping out all the random test HTML files so that it is actually readable and renders correctly.

> **How to interpret:**
>
> - Solid bold arrows (`==>`) show files loaded explicitly in `index.html`.
> - Dotted arrows (`-.->`) show CSS files that **must** be loaded if you want to use that specific minigame JS file.

```mermaid
flowchart LR
    %% Main Game Engine
    subgraph CoreEngine [1. CORE GAME ENGINE]
        index["index.html"]
        style["style.css"]
        cinematicCSS["cinematic_integration.css"]
        rigvedaData["rigveda_data.js"]
        gameJS["game.js"]
        audioJS["audio.js"]
        minigamesJS["minigames/minigames.js (Tone.js)"]
        
        index ==>|loads| style
        index ==>|loads| cinematicCSS
        index ==>|loads| rigvedaData
        index ==>|loads| gameJS
        index ==>|loads| audioJS
        index ==>|loads| minigamesJS
    end

    %% Story Scripts
    subgraph StoryScripts [2. STORY SCRIPTS]
        m1["mandala1.js"]
        m2["mandala2.js"]
        m3_9["mandala3.js through mandala9.js"]
        m10["mandala10.js"]
        
        index ==>|loads| m1
        index ==>|loads| m2
        index ==>|loads| m3_9
        index ==>|loads| m10
    end

    %% Disconnected Minigames
    subgraph Minigames [3. MINIGAMES (Currently unused by index.html)]
        commonCSS["minigames/mandala_minigames.css (Core Styles)"]
        commonJS["minigames/mandala_minigames.js (HUD logic)"]
        
        subgraph Mandala1_Games [Mandala 1 & 2 Games]
            m1GenshinJS["minigames/mandala1_genshin_minigames.js"]
            m1GenshinCSS["minigames/mandala1_genshin_minigames.css"]
            
            m1_2JS["minigames/mandala1_2_minigames.js"]
            m1_2CSS["minigames/mandala1_2_minigames.css"]
            
            m2JS["minigames/mandala2_minigames.js"]
            m2CSS["minigames/mandala2_minigames.css"]
            
            m1GenshinJS -.->|requires| m1GenshinCSS
            m1_2JS -.->|requires| m1_2CSS
            m2JS -.->|requires| m2CSS
            
            m1GenshinJS -.->|requires| commonCSS
            m1_2JS -.->|requires| commonCSS
            m2JS -.->|requires| commonCSS
        end
        
        subgraph GenshinStyle_Games [Mandalas 3 - 10 Games]
            m3_genshinJS["minigames/mandala3_minigames_genshinstyle.js"]
            m3_genshinCSS["minigames/mandala3_minigames_genshinstyle.css"]
            
            m4_genshinJS["minigames/mandala4_minigames_genshinstyle.js"]
            m4_genshinCSS["minigames/mandala4_minigames_genshinstyle.css"]
            
            m10_genshinJS["minigames/mandala10_minigames_genshinstyle.js"]
            m10_genshinCSS["minigames/mandala10_minigames_genshinstyle.css"]
            
            m3_genshinJS -.->|requires| m3_genshinCSS
            m4_genshinJS -.->|requires| m4_genshinCSS
            m10_genshinJS -.->|requires| m10_genshinCSS
            
            m3_genshinJS -.->|requires| commonCSS
            m4_genshinJS -.->|requires| commonCSS
            m10_genshinJS -.->|requires| commonCSS
        end
        
        commonJS -.->|requires| commonCSS
    end

    %% Styling the nodes
    classDef htmlFile fill:#1e1e2e,stroke:#a6e3a1,stroke-width:2px,color:#a6e3a1
    classDef jsFile fill:#1e1e2e,stroke:#f9e2af,stroke-width:2px,color:#f9e2af
    classDef cssFile fill:#1e1e2e,stroke:#89b4fa,stroke-width:2px,color:#89b4fa

    %% Apply styles
    class index htmlFile
    class style,cinematicCSS,commonCSS,m1GenshinCSS,m1_2CSS,m2CSS,m3_genshinCSS,m4_genshinCSS,m10_genshinCSS cssFile
    class rigvedaData,gameJS,audioJS,minigamesJS,m1,m2,m3_9,m10,commonJS,m1GenshinJS,m1_2JS,m2JS,m3_genshinJS,m4_genshinJS,m10_genshinJS jsFile

```
