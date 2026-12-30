function xy_to_pixel(XG, fx, h, W_res, YG, fy, H_res, Sw, Sh) {
    const u = x_to_pixel(XG, fx, h, W_res, Sw) 
    const v = y_to_pixel(YG, fy, h, H_res, Sh)
    return [u,v]
}

//making Sw what ever I want
function x_to_pixel(XG, fx, h, W_res, Sw) {
    const u = (fx*W_res/Sw)*(XG/h) +W_res/2
    return u
}

function y_to_pixel(YG, fy, h, H_res, Sh) {
    const u = (fy*H_res/Sh)*(YG/h) +H_res/2
    return u
}

const fx = 4
const fy = 4
const h = 10



const x = document.querySelector("#x")
const x_value = document.querySelector("#x_value")


const y = document.querySelector("#y")
const y_value = document.querySelector("#y_value")
const circle = document.querySelector("#circle") // Find the circle on the page.

const sw = document.querySelector("#sw")
const sw_value = document.querySelector("#sw_value")

const sh = document.querySelector("#sh")
const sh_value = document.querySelector("#sh_value")



function update_display() {
    const ox = 2
    const oy = 2
  x_value.textContent = x.value // Show the current x value.
  y_value.textContent = y.value // Show the current y value.
  const Sw = 
    sw_value.textContent = sw.value
    sh_value.textContent = sh.value

  const [u,v] = xy_to_pixel(x.valueAsNumber, fx, h, window.innerWidth, 
                        y.valueAsNumber, fy, window.innerHeight, 
                        sw.valueAsNumber, sh.valueAsNumber); // Convert both slider values to pixels using the window size.
  circle.style.left = `${u}px` // Set the horizontal position.
  circle.style.top = `${v}px` // Set the vertical position.
}

x.addEventListener("input", update_display)
y.addEventListener("input", update_display)


sw.addEventListener("input", update_display)
sh.addEventListener("input", update_display)

window.addEventListener("resize", update_display) // Recalculate the position when the window changes size.
update_display() // Position the circle as soon as the page loads.


