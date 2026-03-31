1.) We need HTTPS, unless mobile browsers does not allow camera access.
2.) To test on the mobile browser, I should bind the development port to 0.0.0.0

So, I should start the development server this way: 
`HOST=0.0.0.0 HTTPS=true npm start`

The easiest way to access it from my iPhone, is that I connect my laptop 
to the personal hotspot provided by my phone.

Presign lambda URL is: https://gjihp2pqoa4ri5ztjz3pnfua2m0tkxgh.lambda-url.eu-west-1.on.aws/  
TODO: implement authentication  
TODO: implement lambda call rate limiting  
TODO: implement allowed content types
