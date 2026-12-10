package com.routex.routex.service;

import com.routex.routex.dto.RouteRequest;
import com.routex.routex.entity.Route;
import com.routex.routex.repository.RouteRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RouteService {
    private final RouteRepository routeRepository;

    public RouteService(RouteRepository routeRepository) {
        this.routeRepository = routeRepository;
    }

    public List<Route> getAll() {
        return routeRepository.findAll();
    }

    public Route getById(Long id) {
        return routeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Route not found."));
    }

    public Route add(RouteRequest request) {
        Route route = new Route();
        updateRoute(route, request);
        return routeRepository.save(route);
    }

    public Route update(Long id, RouteRequest request) {
        Route route = getById(id);
        updateRoute(route, request);
        return routeRepository.save(route);
    }

    public void delete(Long id) {
        routeRepository.delete(getById(id));
    }

    private void updateRoute(Route route, RouteRequest request) {
        route.setRouteName(request.routeName());
        route.setStartingPoint(request.startingPoint());
        route.setDestination(request.destination());
    }
}
