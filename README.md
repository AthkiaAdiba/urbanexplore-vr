# UrbanExplore VR

### Exploring Accessibility in Urban Public Spaces

UrbanExplore VR is a non-immersive, browser-based educational
prototype developed using A-Frame, HTML, CSS and JavaScript.

It presents a photograph within an interactive 3D scene
to explore how virtual environments could support inclusive
urban planning education, hybrid teaching and community
participation.

## Live Demonstration

[Explore UrbanExplore VR](https://urbanexplore-vr.vercel.app)

## Background and Motivation

Accessibility is an important aspect of sustainable
and inclusive urban development. However, identifying
accessibility barriers requires an understanding of
how different people experience public spaces.

This project explores how interactive virtual
environments could help students connect urban
planning concepts with observations of physical
urban environments.

## Research Question

How can browser-based virtual environments help
students identify accessibility barriers in
public spaces?

## Learning Objective

After completing the activity, students should
be able to identify potential accessibility
barriers and propose at least one improvement.

## Features

- Interactive browser-based A-Frame environment
- Three educational accessibility hotspots
- Educational explanations and reflection questions
- Learning progress tracking
- Alternative HTML activity buttons
- Activity reset functionality
- Proposed hybrid teaching activities
- Proposed grassroots innovation activities


## Learning Activities

### 1. Walking surface

Students examine different paving patterns and consider
how surface conditions may influence mobility for people
using wheelchairs, walking aids or strollers.

### 2. Level changes

Students investigate raised edges and changes in ground
level and consider their potential effects on pedestrian
movement and independent access.

### 3. Obstacles and clear routes

Students examine the placement of street furniture and
other fixed objects and consider how clear pedestrian
routes can support people with different mobility and
sensory needs.


## Methodology

The prototype was developed using A-Frame,
HTML, CSS and JavaScript.

A photograph was displayed inside a 3D web scene.
Interactive hotspots were positioned near visible
urban design features.

Each hotspot was connected to an educational
explanation and a critical thinking question.

Alternative HTML buttons were included to allow
users to access the educational information
without interacting directly with the 3D scene.

The educational design draws on Pretorius and Myburgh
(2025), particularly their discussion of visualisation,
participation, collaboration and knowledge transfer in
built environment education.

These concepts were applied through an interactive
photographic scene, educational explanations, observation
questions and proposed collaborative learning activities.

The City of Helsinki's SuRaKu accessibility guidelines
provide a relevant reference for further investigation,
particularly their guidance on pedestrian streets and
squares, walking surfaces and differences in elevation.

The prototype does not perform a formal accessibility
assessment against these criteria.

## Potential Applications

### Hybrid Teaching

Classroom and remote students could access the
same environment, investigate accessibility
features, compare observations and collaboratively
propose improvements.

### Grassroots Innovation

Residents and community organisations could use
similar environments to discuss neighbourhood
accessibility challenges and develop locally
informed improvement proposals.

These are proposed applications and have not
yet been evaluated in actual teaching sessions
or community workshops.

## Technology Stack

- A-Frame 1.7.0
- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)

## Running the Project Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/AthkiaAdiba/urbanexplore-vr.git
   ```

2. Open the project folder:

   ```bash
   cd urbanexplore-vr
   ```

3. Open `index.html` using VS Code Live Server,
   or start a local HTTP server.

   ```bash
   python -m http.server 8000
   ```

4. If using the Python server, open
   `http://localhost:8000` in your browser.

An internet connection is required to load A-Frame
from the external CDN. No additional npm packages,
backend or database are required.

## Preliminary Testing

The prototype was tested locally during development
to check the following functions:

- Displaying the photographic environment
- Selecting the three interactive hotspots
- Updating educational content
- Tracking explored learning activities
- Displaying the activity completion message

The preliminary testing focused on technical functionality
rather than learning outcomes. Progress tracking indicates
which activities have been opened, not whether the learner
has understood the educational content.

No formal evaluation of educational effectiveness has
been conducted.

## Limitations

- This is a non-immersive, photograph-based prototype,
  not a complete 360-degree virtual tour or reconstructed
  3D urban environment.

- The photograph represents a single viewpoint and cannot
  show features outside the captured area.

- Physical accessibility conditions, such as surface
  irregularities, gradients, level differences and pathway
  widths, cannot be measured accurately from the photograph alone.

- Camera movement and immersive headset interaction are
  not supported by the current prototype.

- The activity provides alternative HTML buttons, but
  comprehensive accessibility testing has not been conducted.

- Observations cannot replace an on-site accessibility
  assessment or consultation with people with disabilities.

- Educational effectiveness and community participation
  outcomes have not been formally evaluated.

- The photograph is not recent and may not represent
  current physical or accessibility conditions at Keskustori.

## Future Research

Future work could investigate:

- Student perceptions of virtual field trips
- Learning outcomes compared with traditional teaching
- Integration of 360-degree photographic environments
- Accessibility and usability for diverse users
- International collaborative learning
- Community participation through virtual environments
- Integration with GIS and other urban data

## VR Application Mapping

See [VR-Application-Mapping.md](VR-Application-Mapping.md)
for a preliminary comparison of approaches to
VR-based education and community participation.

## References

Pretorius, O. R., & Myburgh, H. (2025).
Analysing virtual reality applications in built environment
education: A study of existing research.
International Conference on Education Research,
2(1), 157–165.
https://doi.org/10.34190/icer.2.1.4268

A-Frame. (n.d.). Introduction (version 1.7.0 documentation).
https://aframe.io/docs/1.7.0/introduction/

City of Helsinki. (n.d.).
Nationwide guidelines on outdoor areas (SuRaKu).
https://helsinkikaikille.hel.fi/en/guidelines-for-implementing-accessibility/nationwide-guidelines-on-outdoor-areas/


## Image Attribution

- **Photograph:** Tampere downtown
- **Photographer:** Paul Berzinn
- **Location:** Keskustori, Tampere, Finland
- **Recorded date:** 3 January 2006, according to
  Wikimedia Commons metadata. The actual capture date
  is uncertain.
- **Source:** Wikimedia Commons / Panoramio
- **Licence:** Creative Commons Attribution-ShareAlike
  3.0 Unported (CC BY-SA 3.0)
- **Original source:**
  https://commons.wikimedia.org/wiki/File:Tampere_downtown_-_panoramio_-_Paul_Berzinn_(1).jpg
- **Licence URL:**
  https://creativecommons.org/licenses/by-sa/3.0/
- **Use and changes:** A resized version of the original
  photograph is displayed within an interactive A-Frame
  scene with educational hotspots.
- **Accessed:** 4 December 2026

The photograph is used as a historical visual example
for educational exploration. It is not intended to
represent current accessibility conditions or replace
an on-site accessibility assessment.
