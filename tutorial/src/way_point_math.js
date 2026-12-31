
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


function find_centre_distances(h, elv_deg, FOVy_deg) {
    const dcentre = ground_distance(h,elv_deg)
    const d_near = ground_distance(h,elv_deg+FOVy_deg/2)
    const d_far = ground_distance(h,elv_deg-FOVy_deg/2)
    return [dcentre, d_near, d_far]
}

export function front_ground_distances_angle(d_side, w, global_az_deg) {
    const global_az_rad = global_az_deg*Math.PI/180
    const d_front_ground = Math.sqrt(d_side**2 + w**2)
    const Fovz_rad = Math.atan(w/d_side)
    const ground_offset_rad = Fovz_rad

    const x_front = d_front_ground*Math.cos(ground_offset_rad+global_az_rad)
    const y_front = d_front_ground*Math.sin(ground_offset_rad+global_az_rad)
    math_test()

    return [x_front, y_front, 0]
}

function math_test() {
    const d_front_ground = Math.sqrt(2**2 + 1**2)
    const Fovz_deg = Math.atan(1/2)*180/Math.PI
    const Fovz_rad = Math.atan(1/2)
    Math.ta
    //should be 26 deg
    const x = d_front_ground*Math.cos(Fovz_rad)
    const y = d_front_ground*Math.sin(Fovz_rad)
}
export function centre_side_vectors_global(h, elv_deg, FOVy_deg, global_az_deg) {
    const [dcentre, d_near, d_far] = find_centre_distances(h, elv_deg, FOVy_deg)

    const global_az_rad = global_az_deg*Math.PI/180
    const YG_centre = dcentre*Math.sin(global_az_rad)
    const XG_centre = dcentre*Math.cos(global_az_rad)

    const YG_near = d_near*Math.sin(global_az_rad)
    const XG_near = d_near*Math.cos(global_az_rad)

    const YG_far = d_far*Math.sin(global_az_rad)
    const XG_far = d_far*Math.cos(global_az_rad)

    const centre_G = [XG_centre,YG_centre,0]
    const centre_near_G = [XG_near, YG_near,0]
    const centre_far_G = [XG_far, YG_far,0]

    return [centre_G,centre_near_G,centre_far_G]
}

// export fucntion centre_

// //unsure about x 
 
export function right_front_vectors_global(h, elv_deg, FOVy_deg, global_az_deg, FOVx_deg) {
    const [dcentre, d_near, d_far] = find_centre_distances(h, elv_deg, FOVy_deg)
    
    const [centre_w_left, centre_w_right] = front_vectors_relative(h, elv_deg, FOVx_deg)
    const [far_w_left, far_w_right] = front_vectors_relative(h, elv_deg+FOVy_deg/2, FOVx_deg)
    const [near_w_left, near_w_right] = front_vectors_relative(h, elv_deg-FOVy_deg/2, FOVx_deg)
    
    const top_right = front_ground_distances_angle(d_far, far_w_right, global_az_deg)
    return top_right
}

export function main_point_vectors(h, elv_deg, FOVy_deg, FOVx_deg, global_az_deg) {
    const {centre_G : [XG_centre,YG_centre],
            centre_near_G : [XG_near, YG_near],
            centre_far_G : [XG_far, YG_far]} = side_vectors_global(h, elv_deg, FOVy_deg, global_az_deg)

    const [centre_left, centre_right] = front_vectors_relative(h, elv_deg, FOVx_deg)
    const [centre_near_left, centre_near_right] = front_vectors_relative(h, elv_deg-FOVy_deg/2, FOVx_deg)
    const [centre_far_left, centre_far_right] = front_vectors_relative(h, elv_deg+FOVy_deg/2, FOVx_deg)

    const centre_G = [XG_centre,YG_centre,0]
    const side_centre_left_G = [XG_centre,YG_centre+centre_left,0]
    const side_centre_right_G = [XG_centre,YG_centre+centre_right,0]

    const bottom_left_G = [XG_near,YG_near+centre_near_left,0]
    const bottom_right_G = [XG_near,YG_near+centre_near_right,0]

    const top_left_G = [XG_far,YG_far+centre_far_left,0]
    const top_right_G = [XG_far,YG_far+centre_far_right,0]

    return [top_left_G, top_right_G, side_centre_left_G, centre_G, side_centre_right_G, bottom_left_G, bottom_right_G]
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

