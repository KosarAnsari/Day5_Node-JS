const {sumReq} = require('./sum');
const requestHandler = (req, res) => {
  console.log(req.url, req.method);
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Practice Set</title></head>");
    res.write("<body><h1>Welcome to Calculator</h1>");
    res.write('<a href = "/calculator">Go to Calculator</a>');
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if(req.url.toLowerCase() === '/calculator'){
    res.setHeader("Content-Type", "text/html");
  res.write(
    `
  <html>
  <head><title>Practice Set</title></head>
  <body>
  <h1>here is the calculator </h1>
  <form action="/calculate-result" method = "POST">
  <input type ="number" placeholder="first number" name = "first"/>
  <input type ="number" placeholder="Second number" name = "second"/>
  <input type = "submit" value="Sum"/>
  </form>
  </body>
  </html>
  
  `
  );
  return res.end();

  }else if(req.url.toLowerCase()=== "/calculate-result" && req.method === 'POST'){
   return sumReq(req,res);
    


  }
  res.setHeader("Content-Type", "text/html");
  res.write(
    `
  <html>
  <head><title>Practice Set</title></head>
  <body>
  <h1>404 Page does not exist </h1>
  <a href="/">Go to Home</a>
  </body>
  </html>
  
  `
  );
  return res.end();
};

exports.requestHandler = requestHandler;
