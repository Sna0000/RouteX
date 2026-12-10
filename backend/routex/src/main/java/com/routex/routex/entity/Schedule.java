package com.routex.routex.entity;

import jakarta.persistence.*;
import java.time.LocalTime;

@Entity
@Table(name = "schedules")
public class Schedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "bus_id")
    private Bus bus;

    @ManyToOne(optional = false)
    @JoinColumn(name = "route_id")
    private Route route;

    @Column(nullable = false)
    private LocalTime pickupTime;

    @Column(nullable = false)
    private LocalTime dropTime;

    @Column(nullable = false)
    private String pickupStop;

    @Column(nullable = false)
    private String dropStop;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Bus getBus() { return bus; }
    public void setBus(Bus bus) { this.bus = bus; }
    public Route getRoute() { return route; }
    public void setRoute(Route route) { this.route = route; }
    public LocalTime getPickupTime() { return pickupTime; }
    public void setPickupTime(LocalTime pickupTime) { this.pickupTime = pickupTime; }
    public LocalTime getDropTime() { return dropTime; }
    public void setDropTime(LocalTime dropTime) { this.dropTime = dropTime; }
    public String getPickupStop() { return pickupStop; }
    public void setPickupStop(String pickupStop) { this.pickupStop = pickupStop; }
    public String getDropStop() { return dropStop; }
    public void setDropStop(String dropStop) { this.dropStop = dropStop; }
}
