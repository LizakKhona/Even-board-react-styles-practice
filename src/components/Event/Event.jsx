import { Card } from "./Event.styled";
import { EventName, Info, Badge } from "./Event.styled";
import { CiLocationOn } from "react-icons/ci";
import { IoIosPerson } from "react-icons/io";



export const EventCard = ({ name, location, speaker, type }) => {
    console.log(name, location, speaker, type);
    
    return (
        <Card>
            <EventName>{name}</EventName>
            <Info>
                <CiLocationOn />
                {location}
            </Info>
            <Info>
                <IoIosPerson />
                {speaker}
            </Info>
            <Badge eventType={type}>{type}</Badge>
        </Card>
    )
}