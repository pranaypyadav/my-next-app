// "use client"

import ServiceList from "../../_components/ServiceList"
import ServcieItem from "../../_components/ServiceItem"

// export const dynamic = "auto"
// export const dynamic = "force-dynamic"
// export const dynamic = "force-static"
// export const dynamic = "error"


const Services = ({ searchParams }) => {

    // const myCookies = await cookies()
    // console.log("My Cookies", myCookies)

    // const search = await searchParams
    // console.log(search)

    // console.log("Running Services Components")


    const services = ["Web Developement", "App Developement", "Digital marketing", "Consulting Services"]

    return (
        <div>
            <h1>Our Services</h1>
            <ServiceList>
                {
                    services.map((service) => {
                        return (
                            <ServcieItem key={service} serviceName={service}></ServcieItem>
                        )
                    })
                }
            </ServiceList>
        </div>
    )
}

export default Services