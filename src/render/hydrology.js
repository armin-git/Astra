import {clamp,ease} from './common.js';
import {normalRadius,dryThreshold} from './impact-map.js';

// Sea levels are fractions of the Forge slider. Reserve the escaping part
// once at impact, then animate the transfer using the saved crater clock.
export class Hydrosphere {
  constructor(){this.reset()}
  reset(loss=0){
    this.loss=Number.isFinite(loss)?clamp(loss):0;
    this.sea=0;this.cloud=0;
  }
  impact(scar,supply,age,scars){
    const charge=clamp((scar.radius/normalRadius-1)/3);
    const liquid=ease(1,2,age);
    const reserved=scars.reduce((sum,s)=>sum+(s.condensate||0)*(1-ease(42,138,s.t)),0);
    const available=Math.max(0,supply-this.loss-reserved)*liquid;
    scar.initialSea=available;
    const boiled=Math.min(available,.009+.30*charge**1.65)*ease(.08,.28,charge);
    const escape=scar.radius>dryThreshold ? .235*charge**2 : .025*ease(.4,.75,charge);
    scar.escaped=Math.min(boiled,escape);
    scar.condensate=boiled-scar.escaped;
    this.loss+=scar.escaped;
  }
  sample(supply,scars){
    let level=supply-this.loss,cloud=0;
    for(const s of scars){
      const rise=ease(0,13,s.t);
      const suspended=(s.condensate||0)*(1-ease(42,138,s.t));
      level+=(s.escaped||0)*(1-rise)-suspended*rise;
      cloud+=rise*(suspended+(s.escaped||0)*(1-ease(12,66,s.t)));
    }
    this.sea=clamp(level,0,supply);
    this.cloud=clamp(cloud*8);
  }
}
