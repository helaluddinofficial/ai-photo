import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/ui/Toggle"

const Home = () => {
  return (
    <div>
      Welcome to Home
      <Button variant="primary">Click me</Button>
      <Button variant="glass">Cl</Button>
      <Button variant="glass">
        {' '}
        <ModeToggle />{' '}
      </Button>
    </div>
  );
}

export default Home
