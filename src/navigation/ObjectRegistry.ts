export type ObjectFact = {
  id: string;
  label: string;
  fact: string;
};

export const OBJECT_REGISTRY: Record<string, ObjectFact> = {
  bldg_mission_control: { id: 'bldg_mission_control', label: 'Mission Control', fact: 'Historic Mission Control supported Gemini, Apollo, and Shuttle flight operations.' },
  bldg_apollo_hall: { id: 'bldg_apollo_hall', label: 'Apollo Exhibit', fact: 'NASA preserves Apollo hardware for education and mission heritage study.' },
  bldg_training_bay: { id: 'bldg_training_bay', label: 'Training Bay', fact: 'Johnson Space Center trains astronauts for EVA, robotics, and ISS procedures.' },
  vehicle_rover: { id: 'vehicle_rover', label: 'Surface Rover', fact: 'Prototype rovers help evaluate lunar and Martian surface operations concepts.' },
  flag_us: { id: 'flag_us', label: 'US Flag', fact: 'U.S. space exploration is a collaboration among NASA centers and international partners.' },
  astronaut_team: { id: 'astronaut_team', label: 'Astronaut Crew', fact: 'Astronaut candidates complete years of systems and mission operations training.' }
};

export const getObjectFact = (id: string) => OBJECT_REGISTRY[id];
