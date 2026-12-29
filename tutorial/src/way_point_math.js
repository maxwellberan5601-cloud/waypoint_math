

const min_threshold = 0
const max_threshold = 180

//add them to check if angles are 180 or 0
export function side_centre(h, elv_deg, FOVy_deg){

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

// export function frin