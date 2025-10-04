package com.cherylorcutt.juniemvc.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;

/**
 * Forwards any unmapped, non-API routes to index.html so that the React SPA can handle client-side routing.
 * Excludes API and static asset paths.
 */
@Controller
class FrontendForwardingController {

    // Forward top-level routes like "/beers" (exclude api/assets/actuator)
    @RequestMapping(value = "/{path:^(?!api$)(?!assets$)(?!actuator$).*$}", method = RequestMethod.GET)
    String forwardTopLevel() {
        return "forward:/index.html";
    }

    // Forward nested routes like "/orders/123" (exclude api/assets/actuator as the first segment)
    @RequestMapping(value = "/{path:^(?!api$)(?!assets$)(?!actuator$).*$}/{*remaining}", method = RequestMethod.GET)
    String forwardNested() {
        return "forward:/index.html";
    }
}
