import defaultEvents from "./events";

function initializeEvents() {

    const events = localStorage.getItem("events");

    if (!events) {

        localStorage.setItem("events", JSON.stringify(defaultEvents));

    }

}

export default initializeEvents;