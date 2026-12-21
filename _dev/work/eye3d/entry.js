/* RPC Rounds 3D eye simulators: one bundle for the EOM, IOL/ICL and gonioscopy pages. */
import { webglOK } from './core.js';
import { eom } from './eom.js';
import { iol } from './iol.js';
import { gonio } from './gonio.js';
window.EYE3D = { webglOK: webglOK, eom: eom, iol: iol, gonio: gonio };
