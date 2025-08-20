import fastify from "fastify";
import cors from "@fastify/cors";
const server = fastify({logger: true});
server.register(cors, {
  origin: "*"
});

const teams = [
    {id: 1, name: "ferrari", base: "Maranello", country: "Italy"},
    {id: 2, name: "Mercedes", base: "Brackley", country: "Germany"},
    {id: 3, name: "Red Bull Racing", base: "Milton Keynes", country: "UK"},
    {id: 4, name: "Alpine", base: "Enstone", country: "France"},
    {id: 5, name: "McLaren", base: "Woking", country: "UK"}
];

const drivers = [
    {id: 1, name: "Lewis Hamilton", team: "Mercedes", country: "UK"},
    {id: 2, name: "Max Verstappen", team: "Red Bull Racing", country: "Netherlands"},
    {id: 3, name: "Charles Leclerc", team: "Ferrari", country: "Monaco"},
    {id: 4, name: "Fernando Alonso", team: "Alpine", country: "Spain"},
    {id: 5, name: "Lando Norris", team: "McLaren", country: "UK"}
]
server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return teams;
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return drivers;
});

interface DriversParams{
    id: string
}

server.get<{Params: DriversParams}>("/drivers/:id", async (request, response) => {
  const  id  = parseInt(request.params.id);
  const driver = drivers.find(driver => driver.id === id);
  if (driver) {
    response.type("application/json").code(200);
    return driver;
  } else {
    response.type("application/json").code(404);
    return { error: "Driver not found" };
  }
});

server.listen({port: 3333}, (err) => {
  if (err) {
    server.log.error(err);
    process.exit(1);
  }
  server.log.info("Server listening on http://localhost:3333");
});
