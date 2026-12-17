<div align="center">

# ASTRA · EVOLVE

**Five eras. One living world. How far down can you fly?**

[Download the standalone game](https://github.com/armin-git/Astra/raw/refs/heads/master/Astra-Evolve.html) · [Flight controls](#flight-controls) · [Build from source](#build-from-source)

<img src="assets/origin.jpg" width="100%" alt="Astra Evolve space exploration concept art">

*Origin — original concept art for Astra Evolve*

</div>

From orbit, Astra is a curve of light. Roll the mouse wheel and the clouds fill your view. Keep going until you can follow traffic between the buildings.

**Astra Evolve** is a 3D browser game about guiding a small creature through five eras of evolution. Send out pulses, choose mutations, and gather companions before the World Eater arrives. Switch on **Flight Assist** when you want to spend more time watching the sky.

## First flight

Download **Astra-Evolve.html** from the link above and open it in a desktop browser with WebGL 2 enabled. The game runs offline in a single file.

- **New Universe** starts your evolution. Move the pointer to guide your creature and click to pulse.
- **Continue** picks up your saved game. Progress stays in your browser, so use the same browser and address when you return.
- **World Forge** lets you experiment. Change the water level, grow a civilization, then send a meteor toward the surface.

> **Try this in World Forge**  
> Press **4** to descend into the city. Set the time to dusk, hide the interface with **H**, then slowly scroll back through the clouds.

## Flight controls

| Input | Action |
| --- | --- |
| Move the mouse · Click | Steer · Pulse |
| Drag · Shift + drag | Rotate the view · Pan |
| Scroll wheel | Zoom in or out |
| 1 / 2 / 3 / 4 | System / Orbit / Clouds / City |
| T | Toggle the camera tour |
| H | Hide or restore the interface |

## Build from source

With Node.js and npm installed, run the following commands.

```sh
git clone https://github.com/armin-git/Astra.git
cd Astra
npm ci
npm run build
npm start
```

Open [localhost:5217](http://127.0.0.1:5217/). Run `npm test` to check flight behavior and game sessions. After editing the source, run `npm run build` again to refresh the browser bundles and standalone HTML.

## Inside the universe

The game renders its planets, clouds, cities, and meteor trails in real time with Three.js and custom shaders. Web Audio generates the soundtrack in the browser.

- [Camera](src/render/camera.js) — follow the descent from the solar system to the riverside.
- [Architecture](src/render/architecture.js) — see how buildings and traffic populate the city.
- [Flight](src/flight.js) — tune the creature’s momentum and curved dash.
- [Gameplay](src/play.js) — explore progression, input, and the interface.

[Apache 2.0 license](LICENSE) · [Three.js license](THREE-LICENSE.txt)
