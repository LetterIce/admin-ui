import React, { useState } from "react";
import { Link } from "react-router-dom";

function FormSignIn(props) {
  const { onSubmit } = props;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(email, password);
  };

  return (
    <div className="mt-8">
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email" className="block text-sm">
            Email address
          </label>
          <input
            type="email"
            className="text-sm rounded-md w-full bg-special-mainBg border border-gray-03 text-gray-01 p-2 mt-1 focus:border-black focus:outline-none focus:ring-0"
            placeholder="hello@example.com"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mt-4">
          <label htmlFor="password" className="block text-sm text-gray-01">
            Password
          </label>
          <input
            className="text-sm border border-gray-03 rounded-md w-full mt-1 p-2 focus:outline-none focus:ring-0 focus:border-black bg-special-mainBg"
            type="password"
            name="password"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center">
            <input
              className="accent-primary"
              type="checkbox"
              name="status"
              id="status"
            />
            <label htmlFor="status" className="text-sm text-gray-01 ml-2">
              Keep me signed in
            </label>
          </div>
          <div>
            <a href="#" className="text-primary text-sm font-bold">
              Forgot password?
            </a>
          </div>
        </div>

        <button
          className="rounded-md text-sm bg-primary text-white w-full py-2.5 mt-6 cursor-pointer"
          type="submit"
        >
          Login
        </button>
      </form>

      <div className="flex justify-center text-xs text-gray-03 items-center flex-col relative my-6">
        <div className="border-t border-gray-03 w-full"></div>
        <div className="bg-special-mainBg px-3 absolute">or sign in with</div>
      </div>

      <div>
        <button
          className="flex items-center justify-center rounded-md text-sm w-full py-2.5 bg-gray-05 text-gray-01 cursor-pointer"
          type="button"
        >
          <svg
            className="h-5 w-5 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="-0.5 0 48 48"
          >
            <path
              d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24"
              fill="#FBBC05"
            />
            <path
              d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333"
              fill="#EB4335"
            />
            <path
              d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667"
              fill="#34A853"
            />
            <path
              d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24"
              fill="#4285F4"
            />
          </svg>
          <span>Continue with Google</span>
        </button>
      </div>

      <div className="flex justify-center mt-6">
        <Link to="/register" className="text-primary text-sm font-bold">
          Create an account
        </Link>
      </div>
    </div>
  );
}

export default FormSignIn;
