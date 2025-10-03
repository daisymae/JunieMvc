package com.cherylorcutt.juniemvc.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

/**
 * Forwards any unmapped (non-file) routes to index.html so that the React SPA can handle client-side routing.
 * This does not interfere with existing API endpoints, which are mapped explicitly via @RestController.
 */
@Controller
class FrontendForwardingController {

    // Match any path without a dot (.) which likely indicates a static file, and forward to index.html
    @RequestMapping({"/{path:[^\\.]*}", "/**/{path:[^\\.]*}"})
    String forward() {
        return "forward:/index.html";
    }
}
