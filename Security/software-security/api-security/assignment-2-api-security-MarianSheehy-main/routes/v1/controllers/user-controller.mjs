export class UserController {
  constructor(userService) {
    this.userService = userService;
  }
  async getUserById(req) {
    const id = req.params.id;
    const user = await this.userService.getUserById(id);
    return {
      status: 200,
      body: {
        id: user.getId(),
        username: user.getUsername()
      }
    };
  }

  async createUser(req) {
    // TODO: implement user validation
    // TODO: implement password policy
    const user = req.body;
    const createdUser = await this.userService.createUser(user);
    return {
      status: 201,
      body: createdUser
    };
  }

  async listUsers() {
    return {
      status: 200,
      body: await this.userService.listUsers()
    };
  }

  async deleteUser(req) {
    const id = req.params.id;
    const deletedUser = await this.userService.deleteUser(id);
    return {
      status: 200, // hmmmm is this always a 200?
      body: deletedUser || { message: "user not found" }
    };
  }
}