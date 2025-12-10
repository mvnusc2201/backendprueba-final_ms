const request = require("supertest");
const app = require("../index");

describe("Pruebas API Cafetería Nanacao", () => {
  test("GET /cafes debe retornar 200 y un arreglo con al menos un objeto", async () => {
    const response = await request(app).get("/cafes");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    expect(typeof response.body[0]).toBe("object");
  });

  test("DELETE /cafes/:id debe retornar 404 si el id no existe", async () => {
    const idInexistente = 9999;

    const response = await request(app)
      .delete(`/cafes/${idInexistente}`)
      .set("Authorization", "Bearer tokenDePrueba");

    expect(response.status).toBe(404);
  });

  test("POST /cafes debe crear un nuevo café y retornar 201", async () => {
    const nuevoCafe = {
      id: Date.now(),
      nombre: "Nuevo Café Test"
    };

    const response = await request(app).post("/cafes").send(nuevoCafe);

    expect(response.status).toBe(201);
    expect(response.body).toContainEqual(nuevoCafe);
  });

  test("PUT /cafes/:id debe retornar 400 si el id del payload difiere del id del parametro", async () => {
    const idParams = 10;
    const cafePayload = { id: 20, nombre: "Café Actualizado" };

    const response = await request(app)
      .put(`/cafes/${idParams}`)
      .send(cafePayload);

    expect(response.status).toBe(400);
  });
});
