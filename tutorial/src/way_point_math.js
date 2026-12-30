
//output points


const min_threshold = 0
const max_threshold = 180

//add them to check if angles are 180 or 0
export function side_vectors(h, elv_deg, FOVy_deg){

    const dcentre = ground_distance(h,elv_deg)
    const d_near = ground_distance(h,elv_deg+FOVy_deg/2)
    const d_far = ground_distance(h,elv_deg-FOVy_deg/2)

    return [dcentre,d_near, d_far]
}

export function side_vectors_global(h, elv_deg, FOVy_deg, global_az_deg) {

    const dcentre = ground_distance(h,elv_deg)
    const d_near = ground_distance(h,elv_deg+FOVy_deg/2)
    const d_far = ground_distance(h,elv_deg-FOVy_deg/2)


    const global_az_rad = global_az_deg*Math.PI/180
    const YG_centre = dcentre*Math.sin(global_az_rad)
    const XG_centre = dcentre*Math.cos(global_az_rad)

    const YG_near = d_near*Math.sin(global_az_rad)
    const XG_near = d_near*Math.cos(global_az_rad)

    const YG_far = d_far*Math.sin(global_az_rad)
    const XG_far = d_far*Math.cos(global_az_rad)

    return {centre_G : [XG_centre,YG_centre],
            centre_near_G : [XG_near, YG_near],
            centre_far_G : [XG_far, YG_far]}
}


function ground_distance(h,angle_deg) {
    if (angle_deg >= max_threshold || min_threshold >= angle_deg) {
        return null
    }
    return h/Math.tan(angle_deg * Math.PI/180)
}

export function front_vectors_relative(h, camera_deg, FOVx_deg) {
    const camera_rad = camera_deg*Math.PI/180 
    const FOVx_rad = FOVx_deg*Math.PI/180

    const L = h/Math.sin(camera_rad) 
    const w = L*Math.tan(FOVx_rad/2)
    const left = -w
    const right = w

    return [left,right]
}



export function corner_vectors(h, elv_deg, FOVy_deg, global_az_deg) {
    const {centre_G, centre_near_G,centre_far_G} = side_vectors_global(h, elv_deg, FOVy_deg, global_az_deg)
    // const [centre_left, centre_right] = front_vectors_relative(h, camera_deg, FOVx_deg)
    return {centre_G, centre_near_G,centre_far_G}

    // const [centre_left, centre_right] = front_vectors(h, elv_deg, FOVx_deg)
    // const [far_left, far_right] = front_vectors(h, elv_deg+FOVy_deg/2, FOVx_deg)
    // const [near_left, near_right] = front_vectors(h, elv_deg-FOVy_deg/2, FOVx_deg)


}











export function xy_to_pixel(XG, fx, h, W_res, YG, fy, H_res) {
    const u = x_to_pixel(XG, fx, h, W_res) 
    const v = y_to_pixel(YG, fy, h, H_res)
    return [u,v]
}

//making Sw what ever I want
function x_to_pixel(XG, fx, h, W_res) {
    const Sw = 300 //cause I said so
    const u = (fx*W_res/Sw)*(XG/h) +W_res/2
    return u
}

function y_to_pixel(YG, fy, h, H_res) {
    const Sh = 300 //cause I said so
    const u = (fy*H_res/Sh)*(YG/h) +H_res/2
    return u
}

