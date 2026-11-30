import { Board } from "./EventBoard.styled"
import { EventCard } from "../Event/Event"
    

export const EventBoard = ({ events }) => {    
    return (
      <Board>
        {events.map(({ name, location, speaker, type }) => (
            <EventCard
              key={name}
              name={name}
              location={location}
              speaker={speaker}
              type={type}
            />
        ))}
      </Board>
    );
}