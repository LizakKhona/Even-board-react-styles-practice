import { GlobalStyle } from './components/GlobalStyles'
import { Container } from './App.styled'
import { PageTitle } from './components/PageTitle/PageTitle'
import { EventBoard } from './components/EventBoard/EventBoard';
import upcomingEvents from "./upcoming-events.json"


function App() {

  return (
    <Container>
      <PageTitle text={"24th Core Worlds Coalition Conference"} />
      <EventBoard events={upcomingEvents} />
      <GlobalStyle />
    </Container>
  );
}

export default App
