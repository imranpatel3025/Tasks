export class CustomRegex {

  static password = '/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&]{8}$/';

  static onlyText = '[a-zA-Z]*';

  static onlyNums = '[0-9]\\d{3}*';

  static username = '^[a-zA-Z ]*$';

  static email = '^[a-zA-Z0-9._-]+@[a-zA-Z0-9-_.]+\\.[a-zA-Z]{2,100}$';

  static updateEmail = '/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@(([0-9]{1,3}\.[0-9]{1,3}\.[0-...';

}