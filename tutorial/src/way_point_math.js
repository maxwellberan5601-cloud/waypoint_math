



export function side_centre(h, elv_deg, FOVy_deg){
    const elv_rad = elv_deg* (Math.PI/180)
    const FOVy_rad = FOVy_deg*(Math.PI/180)
    const dcentrex = h/Math.tan(elv_rad)
    const d_nearx = h/Math.tan(elv_rad+FOVy_rad/2)
    const d_farx = h/Math.tan(elv_rad-FOVy_rad/2)
    return [dcentrex,d_nearx, d_farx]
}