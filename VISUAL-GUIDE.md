# Visual Guide
## Military Patrol Tracking System

---

## Table of Contents

1. [Interface Overview](#interface-overview)
2. [Landing Page](#landing-page)
3. [Super Admin Dashboard](#super-admin-dashboard)
4. [HQ Dashboard](#hq-dashboard)
5. [Patrol Dashboard](#patrol-dashboard)
6. [Mobile Views](#mobile-views)
7. [Video Call Interface](#video-call-interface)
8. [SOS Alert Interface](#sos-alert-interface)

---

## Interface Overview

### Main Layout

```
┌─────────────────────────────────────────────────┐
│  HEADER: Logo | Title | User Info | Logout  │  ← Fixed top bar
├─────────────────────────────────────────────────┤
│                                                 │
│                                                 │
│  MAIN CONTENT AREA                              │
│  (Maps, Forms, Lists, etc.)                     │
│                                                 │
│                                                 │
│                                                 │
├─────────────────────────────────────────────────┤
│  FOOTER: Credits | Copyright                  │  ← Fixed bottom bar
└─────────────────────────────────────────────────┘
```

### Color Scheme

| Element | Color | Hex Code |
|---------|-------|----------|
| Primary | Emerald | `#10b981` |
| Background | Dark Slate | `#0f172a` |
| Cards | Semi-transparent Dark | `rgba(15, 23, 42, 0.15)` |
| Text | White/Light Gray | `#ffffff`, `#e2e8f0` |
| Borders | Slate | `rgba(51, 65, 85, 0.85)` |
| SOS Alert | Red | `#ef4444` |
| Online Status | Green | `#10b981` |
| Offline Status | Red | `#ef4444` |

---

## Landing Page

### Layout

```
┌─────────────────────────────────────────────────┐
│  [LOGO] Military Patrol Tracking               │
│          Real-time location tracking...          │
│                                                 │
│              [LOGO]                            │
│                                                 │
│     Military Patrol Tracking System             │
│     Real-time location tracking and...          │
│     Developed by Major Wahid                   │
│                                                 │
│  ┌───────────────────────────────────────┐   │
│  │  ACCESS SYSTEM                      │   │
│  │                                       │   │
│  │  [ Enter Access Code ___________ ] │   │
│  │                                       │   │
│  │     [  ACCESS DASHBOARD  ]          │   │
│  └───────────────────────────────────────┘   │
│                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │Tracking  │  │SOS Alerts│  │Offline   │  │
│  │Real-time  │  │Instant   │  │GPS Buffer │  │
│  │GPS every  │  │emergency  │  │sync on   │  │
│  │3 seconds  │  │notifi...  │  │reconnect  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Key Elements

1. **Logo Display** - Large, centered with transparent background
2. **Title** - "Military Patrol Tracking System"
3. **Description** - Brief system overview
4. **Access Form** - Single input field for access code
5. **Feature Cards** - Three cards highlighting key features

### Interactions

- **Access Code Input**: Type code (8 characters max)
- **Super Admin Password**: Appears when code `92481526` entered
- **Access Button**: Submits the form and routes to appropriate dashboard

---

## Super Admin Dashboard

### Layout

```
┌─────────────────────────────────────────────────┐
│  [LOGO] Super Admin Dashboard          [Logout]│
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  Overview Statistics                            │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐        │
│  │  Total  │ │  Active  │ │ Pending │        │
│  │   HQs   │ │   HQs   │ │Approvals│        │
│  │    12   │ │    8    │ │    2    │        │
│  └─────────┘ └─────────┘ └─────────┘        │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  [HQ Management]  [Subscription Plans]         │
├─────────────────────────────────────────────────┤
│                                                 │
│  HQ LIST                                       │
│  ┌─────────────────────────────────────┐      │
│  │ [LOGO] 10 Div HQ        [Approve]   │      │
│  │         Status: Active               │      │
│  │         Subscription: Sprint         │      │
│  │         [Upload Logo][Deactivate]   │      │
│  └─────────────────────────────────────┘      │
│                                                 │
│  ┌─────────────────────────────────────┐      │
│  │ [LOGO] 65 BDE HQ        [Approve]   │      │
│  │         Status: Pending              │      │
│  │         No subscription              │      │
│  │         [Upload Logo][Delete]        │      │
│  └─────────────────────────────────────┘      │
│                                                 │
│  [Register New HQ +]                          │
└─────────────────────────────────────────────────┘
```

### Key Elements

1. **Overview Statistics** - Quick stats cards
2. **Tabs** - Switch between HQ Management and Subscription Plans
3. **HQ Cards** - Each HQ with:
   - Logo (if uploaded)
   - Name/Display Name
   - Status (Active/Pending)
   - Subscription info
   - Action buttons

### Actions

- **Register New HQ**: Opens registration form
- **Approve**: Activates pending HQ
- **Upload Logo**: Opens file picker for PNG
- **Deactivate**: Disables HQ access
- **Delete**: Removes HQ permanently

---

## HQ Dashboard

### Layout

```
┌─────────────────────────────────────────────────┐
│  [LOGO] 10 Div HQ Control Dashboard    [Logout]│
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  [PATROLLING: 5] [TOTAL: 12] [SOS: 0] [CAMPS: 3]│
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│                                                 │
│  MAIN MAP AREA                                  │
│  (Full screen map with patrol markers)           │
│                                                 │
│   [Patrol A] →→→ Trail path                   │
│                                                 │
│      [Camp 1]   [Patrol B]                     │
│                                                 │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  [🔥 Heatmap] [〰️ Trails] [🏕️ Camps]          │
│  [🔄 Refresh] [📋 Show/Hide Panel]             │
└─────────────────────────────────────────────────┘

SIDE PANEL (Toggle):
┌─────────────────────┐
│  Patrol Control     │
│  ┌───────────────┐  │
│  │ [Patrols] [SOS]│  │
│  └───────────────┘  │
│                     │
│  Patrol A           │
│  Status: Patrolling │
│  [📞] [📹]         │
│                     │
│  Patrol B           │
│  Status: Idle       │
│  [📞] [📹]         │
└─────────────────────┘
```

### Key Elements

1. **Stats Bar** - Floating overlay with counts
2. **Main Map** - Full screen interactive map
3. **Control Buttons** - Bottom left corner
4. **Side Panel** - Right side, toggleable
5. **SOS Panel** - Appears when alerts active

### Map Features

- **Patrol Markers** - Clickable, show details
- **Trails** - Colored lines showing movement
- **Heatmap** - Color density overlay
- **Camp Markers** - Permanent locations
- **SOS Alerts** - Red flashing markers

---

## Patrol Dashboard

### Layout

```
┌─────────────────────────────────────────────────┐
│  [LOGO] John Doe                               │
│  Alpha Co • Camp Bravo • 10 Div    [🕒 14:32]│
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  [Unit: Alpha]  [Camp: Bravo]  [Strength: 8]  │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│                                                 │
│  MAIN MAP AREA                                  │
│  (Your location with trail)                     │
│                                                 │
│         [You are here] ●                        │
│              ↓↓↓                               │
│           Trail path                           │
│                                                 │
└─────────────────────────────────────────────────┘

                        [⏱️]

┌─────────────────────────────────────────────────┐
│  [START PATROL] [📞] [📹] [🆘 SOS]           │
└─────────────────────────────────────────────────┘
```

### Key Elements

1. **Header** - Patrol info, HQ name, time
2. **Quick Stats** - Unit, Camp, Strength
3. **Main Map** - Your location and trail
4. **Status Button** - Clock icon (click for history)
5. **Action Buttons** - Bottom bar

### Status Indicators

- **Start Patrol** (Green): Begin tracking
- **Stop Patrol** (Red): End tracking
- **GPS Signal**: Online/Offline indicator
- **Patrol Status**: Idle/Patrolling/SOS

---

## Mobile Views

### Landing Page (Mobile)

```
┌─────────────────┐
│ [LOGO]          │
│ Military Patrol │
│   Tracking      │
│                 │
│      [LOGO]     │
│                 │
│  Access System  │
│  [_______]      │
│  [  Access  ]   │
│                 │
│  ┌─────┐        │
│  │Track│        │
│  └─────┘        │
│  ┌─────┐        │
│  │ SOS │        │
│  └─────┘        │
│  ┌─────┐        │
│  │Off- │        │
│  │line │        │
│  └─────┘        │
└─────────────────┘
```

### Patrol Dashboard (Mobile)

```
┌─────────────────┐
│ [LOGO] John Doe │
│ Alpha • Bravo   │
│      [🕒 14:32] │
└─────────────────┘

┌─────────────────┐
│ Unit: Alpha     │
│ Camp: Bravo     │
│ Str: 8          │
└─────────────────┘

┌─────────────────┐
│                 │
│   MAP AREA      │
│                 │
│      ● You      │
│                 │
└─────────────────┘

┌─────────────────┐
│ [START PATROL]  │
└─────────────────┘

[📞] [📹] [🆘]
```

### HQ Dashboard (Mobile)

```
┌─────────────────┐
│ [LOGO] 10 Div   │
│   Control       │
│      [🕒 14:32] │
└─────────────────┘

┌─────────────────┐
│ [5]Patrol [0]SOS│
└─────────────────┘

┌─────────────────┐
│                 │
│   MAP AREA      │
│                 │
│   ● Patrol A    │
│   ● Patrol B    │
│                 │
└─────────────────┘

[🔥] [〰️] [🏕️] [🔄]
[📋 Panel] [🆘 SOS]
```

---

## Video Call Interface

### Incoming Call Modal

```
┌─────────────────────────────────────┐
│                                     │
│         [📞 Video Icon]             │
│                                     │
│       Incoming Call                 │
│                                     │
│  Video call from HQ Control        │
│                                     │
│  [  Accept  ]    [  Reject  ]      │
│                                     │
└─────────────────────────────────────┘
```

### Active Call (Maximized)

```
┌─────────────────────────────────────┐
│  [◀] HQ Control    [🔊] [📹] [✕] │
│                    [00:05]        │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│                                     │
│                                     │
│       REMOTE VIDEO                   │
│      (HQ's camera feed)             │
│                                     │
│                                     │
│                                     │
│                                     │
└─────────────────────────────────────┘

┌─────┐
│ YOU │ ← Picture-in-Picture
└─────┘    (Your camera)

┌─────────────────────────────────────┐
│        [🎙️] [📹] [📞]             │
└─────────────────────────────────────┘
```

### Audio Call (Video Disabled)

```
┌─────────────────────────────────────┐
│                                     │
│         [📞 Phone Icon]             │
│                                     │
│       HQ Control                    │
│       Audio Call                    │
│                                     │
│   ▂▃▅▇▇▅▃▂  (Audio Visualizer)     │
│   ▃▄▆▃▄▆▄▃  (Animated bars)       │
│   ▂▃▅▇▇▅▃▂  (When speaking)        │
│                                     │
│        [🎙️] [📞]                   │
└─────────────────────────────────────┘
```

### Call Controls

| Button | Function | Description |
|--------|----------|-------------|
| 🎙️ | Mute | Toggle microphone |
| 📹 | Video | Toggle camera |
| 📞 | End Call | Hang up |
| ◀/▶ | Min/Max | Resize call window |

---

## SOS Alert Interface

### SOS Panel (HQ Dashboard)

```
┌─────────────────────────────────────┐
│  🔴 SOS ALERTS                      │
├─────────────────────────────────────┤
│                                     │
│  🚨 NEW - Patrol Alpha               │
│     Location: [Map marker]         │
│     Time: 14:32:15                  │
│     Message: Emergency assist...    │
│     [View Details] [Resolve]        │
│                                     │
│  ⚠️ Responding - Patrol Bravo        │
│     Location: [Map marker]         │
│     Time: 14:28:45                  │
│     [View Details] [Resolve]        │
│                                     │
└─────────────────────────────────────┘
```

### SOS Confirmation (Patrol)

```
┌─────────────────────────────────────┐
│                                     │
│         🚨 SOS ALERT                 │
│                                     │
│  Are you sure you want to           │
│  send an SOS alert?                 │
│                                     │
│  This will notify HQ and            │
│  nearby patrols immediately.         │
│                                     │
│  [  CANCEL  ]    [  CONFIRM  ]    │
│                                     │
└─────────────────────────────────────┘
```

### SOS Detail View

```
┌─────────────────────────────────────┐
│  🔴 SOS Alert Details                │
├─────────────────────────────────────┤
│  Patrol: Alpha Company              │
│  Unit: Alpha                        │
│  Camp: Camp Bravo                   │
│  Strength: 8                        │
│                                     │
│  Location:                          │
│  Latitude: 34.0522                  │
│  Longitude: -118.2437               │
│  [Show on Map]                      │
│                                     │
│  Time: Feb 20, 2025 14:32:15       │
│                                     │
│  Message:                            │
│  "Medical emergency - requires      │
│   immediate assistance"              │
│                                     │
│  [  CALL PATROL  ]  [  RESOLVE  ]  │
│                                     │
└─────────────────────────────────────┘
```

---

## Icon Reference

### Status Icons

| Icon | Meaning |
|------|---------|
| 🟢 | Online / Active / Safe |
| 🔴 | Offline / Emergency / Error |
| 🟡 | Warning / Connecting |
| ⚪ | Inactive / Unknown |

### Action Icons

| Icon | Function |
|------|----------|
| ▶️ | Start |
| ⏹️ | Stop |
| 📞 | Audio Call |
| 📹 | Video Call |
| 🆘 | SOS / Emergency |
| 🔄 | Refresh |
| ⚙️ | Settings |
| 📋 | List / Panel |
| ❌ | Close / Delete |
| ✅ | Confirm / Approve |
| 🔍 | Search |
| 📍 | Location |
| 🗺️ | Map |

### Feature Icons

| Icon | Feature |
|------|---------|
| 🔥 | Heatmap |
| 〰️ | Trails |
| 🏕️ | Camps |
| ⏱️ | Timer / Status |
| 📊 | Statistics |
| 👥 | Users / Patrols |
| 🎙️ | Microphone |
| 📹 | Camera |
| 📡 | Signal / WiFi |

---

## Color Coding

### Status Colors

- **Green**: Safe, Active, Online
- **Yellow**: Warning, Pending, Connecting
- **Red**: Emergency, Error, Offline
- **Blue**: Information, Neutral
- **Gray**: Inactive, Disabled

### UI Element Colors

- **Background**: Dark slate (`#0f172a`)
- **Cards**: Semi-transparent dark
- **Primary Action**: Emerald green
- **Destructive Action**: Red
- **Secondary**: Slate/Gray
- **Text**: White and light grays

---

## Responsive Breakpoints

### Mobile (Mobile First)
- **Width**: < 640px
- **Layout**: Single column
- **Text**: Smaller, optimized for touch
- **Buttons**: Full width, larger touch targets

### Tablet
- **Width**: 640px - 1024px
- **Layout**: Adapted grid
- **Text**: Medium size
- **Buttons**: Comfortable touch size

### Desktop
- **Width**: > 1024px
- **Layout**: Full features
- **Text**: Standard size
- **Buttons**: Standard size

---

## Interaction Patterns

### Button States

```
Normal:  [ Button ]
Hover:   [ Button ]  (slightly lighter)
Active:  [ Button ]  (more intense)
Disabled: [ Button ]  (grayed out)
```

### Form Inputs

```
Focus:    [______________]  (border highlights)
Error:    [______________]  (red border)
Success:  [______________]  (green border)
```

### Map Interactions

```
Hover:    Marker slightly larger
Click:    Show info popup
Drag:    Pan map
Scroll:   Zoom in/out
```

---

## Animation Patterns

### Page Transitions
- Fade in/out
- Slide from right/left
- Scale effect

### Button Interactions
- Subtle scale on hover
- Color transition
- Ripple effect (if supported)

### Map Markers
- Pulse animation for SOS
- Fade in when loaded
- Smooth trail drawing

---

## Accessibility Features

### Keyboard Navigation
- Tab through interactive elements
- Enter/Space to activate
- Escape to close modals

### Screen Readers
- ARIA labels on all buttons
- Alt text on images
- Proper heading hierarchy

### High Contrast
- WCAG AA compliant
- Text shadows for readability
- Clear focus indicators

---

## Performance Indicators

### Loading States

```
[ Loading... ]
[ Fetching data... ]
[ Connecting... ]
```

### Empty States

```
No patrols found
No SOS alerts
No data available
```

### Error States

```
Connection lost
Failed to load data
An error occurred
```

---

**Visual Guide v1.0**  
Last Updated: February 20, 2025

For complete operating instructions, see OPERATING-MANUAL.md
For quick reference, see QUICK-REFERENCE.md
