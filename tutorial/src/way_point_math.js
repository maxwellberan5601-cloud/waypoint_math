

const min_threshold = 0
const max_threshold = 180

//add them to check if angles are 180 or 0
export function side_vectors(h, elv_deg, FOVy_deg){

    const dcentrex = ground_distance(h,elv_deg)
    const d_nearx = ground_distance(h,elv_deg+FOVy_deg/2)
    const d_farx = ground_distance(h,elv_deg-FOVy_deg/2)

    return [dcentrex,d_nearx, d_farx]
}

function ground_distance(h,angle_deg) {
    if (angle_deg >= max_threshold || min_threshold >= angle_deg) {
        return null
    }
    return h/Math.tan(angle_deg * Math.PI/180)
}

export function front_vectors(h, elv_deg, FOVx_deg) {
    const elv_rad = elv_deg*Math.PI/180
    const FOVx_rad = FOVx_deg*Math.PI/180

    const L = h/Math.sin(elv_rad)
    const w = L*Math.tan(FOVx_rad/2)
    const y_left = -w
    const y_right = w
    
    return [y_left,y_right]
}

