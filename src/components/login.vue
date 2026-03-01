<template>
  <div class="login flex flex-col items-center justify-center">
    <h1>Login</h1>

    <form class="flex flex-col items-center justify-center w-80">
      <input type="text" placeholder="Email" />
      <input type="password" placeholder="Enter password" />
      <input type="submit" value="Login" />

    </form>
  </div>
</template>

<style>

body {
  margin: 0;
  height: 100vh;
  font-family: Arial, Helvetica, sans-serif;
}


.login {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #ffffff;
  padding: 30px;
  border-radius: 12px;
  width: 40%;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);

}


.login h1 {
  margin-bottom: 20px;
  color: #333;
  font-size: 26px;
}


input[type="text"],
input[type="password"] {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
  transition: 0.3s;
}

input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 5px rgba(102, 126, 234, 0.6);
}


input[type="submit"] {
  width: 100%;
  margin-top: 15px;
  padding: 12px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;
}

input[type="submit"]:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}
</style>
