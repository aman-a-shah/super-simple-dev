// http - hypertext transfer protocol
// https - secure version

const xhr = new XMLHttpRequest();
xhr.addEventListener('load', () => {
    
}); // wait till response loaded
xhr.open('GET', 'https://supersimplebackend.dev/hello'); // Backend Request
// each http request will receive a single response

xhr.send();

// status codes
// 4 _ _ status code (e.g. 404) means our problem (sent request to unsuported url)
// 5 _ _ status code means backend problem (e.g. server crashed)
// 2 _ _ status code means successful

// API: application programming interface
// backend API: all the ways we interact with backend

// backend can response with:
    // PLAIN TEXT
    // JSON
    // HTML
    // IMAGE

// backend requests
    // GET: get smthg from backend
    // POST: create smthg 
    // PUT: update smthg
    // DELETE: delete smthg