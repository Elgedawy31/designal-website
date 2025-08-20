import logo_light from "@/public/images/logolight.webp"
import logo from "@/public/images/logo.webp"

export let nav = {
    logo,
    logo_light,
    links: [
        {label: "Home" , path: "/"},
        {label: "About us" , path: "/#about"},
        {label: "Services" , path: "/#services"},
        {label: "Contact" , path: "/contact"},
    ]
}