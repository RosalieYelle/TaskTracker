package com.tasktracker.backend.model;

import java.util.ArrayList;
import java.util.List;

public class TaskList {

    private Long id;
    private String name;
    private List<Goal> goals = new ArrayList<Goal>();

    public TaskList() {
    }

    public TaskList(Long id, String name) {
        this.id = id;
        this.name = name;
    }

    //Getters and setters
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }

    public List<Goal> getGoals() {
        return goals;
    }
    public void setGoals(List<Goal> goals) {
        this.goals = goals;
    }
    //Method to add the goals to the list
    public void addGoal(Goal goal) {
        this.goals.add(goal);
    }
}
