import { useEffect, useState } from "react";
import "./Dashboard.css";
import { createList, getAllLists, addGoalToList } from "../../taskListApi";
import type { TaskList } from "../../types";

export default function Dashboard() {
  const [lists, setLists] = useState<TaskList[]>([]);
  const [selectedListId, setSelectedListId] = useState<number | null>(null);
  const [checkedGoals, setCheckedGoals] = useState<boolean[]>([]);
  const [newListName, setNewListName] = useState("");
  const [newGoalText, setNewGoalText] = useState("");

  // Load lists from backend
  useEffect(() => {
    getAllLists().then((data) => {
      setLists(data);
      if (data.length > 0) {
        setSelectedListId(data[0].id);
        setCheckedGoals(data[0].goals.map(() => false));
      }
    });
  }, []);

  const selectedList = lists.find((l) => l.id === selectedListId);

  const toggleGoalChecked = (index: number) => {
    const updated = [...checkedGoals];
    updated[index] = !updated[index];
    setCheckedGoals(updated);
  };

  const handleCreateList = async () => {
    if (!newListName.trim()) return;
    const newList = await createList(newListName);
    setLists((prev) => [...prev, newList]);
    setNewListName("");
  };

  const handleAddGoal = async () => {
    if (selectedListId === null || !newGoalText.trim()) return;
    const newGoal = await addGoalToList(selectedListId, newGoalText);
    setLists((prev) =>
      prev.map((list) =>
        list.id === selectedListId
          ? { ...list, goals: [...list.goals, newGoal] }
          : list
      )
    );
    setCheckedGoals((prev) => [...prev, false]);
    setNewGoalText("");
  };

  return (
    <section className="dashboard-section" id="task">
      <div className="dashboard">
        {/* Sidebar — Lists */}
        <div className="sidebar">
          <h2>My Lists</h2>
          <ul>
            {lists.map((list) => (
              <li
                key={list.id}
                className={`list-item ${list.id === selectedListId ? "active" : ""}`}
                onClick={() => {
                  setSelectedListId(list.id);
                  setCheckedGoals(list.goals.map(() => false));
                }}
              >
                {list.name}
              </li>
            ))}
          </ul>
          <input
            type="text"
            placeholder="Make a new list"
            className="list-input"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
          />
          <button className="add-list" onClick={handleCreateList}>
            + Add List
          </button>
        </div>

        {/* Goals Panel */}
        <div className="goals-panel">
          <h2>{selectedList?.name} Goals</h2>
          <ul>
            {selectedList?.goals.map((goal, i) => (
              <li key={goal.id} className="goal-item">
                <label className="goal-label">
                  <input
                    type="checkbox"
                    checked={checkedGoals[i]}
                    onChange={() => toggleGoalChecked(i)}
                  />
                  <span className="goal-text">{goal.description}</span>
                </label>
              </li>
            ))}
          </ul>
          <input
            type="text"
            placeholder="Make a new goal"
            className="goal-input"
            value={newGoalText}
            onChange={(e) => setNewGoalText(e.target.value)}
          />
          <button className="add-goal" onClick={handleAddGoal}>
            + Add Goal
          </button>
        </div>
      </div>
    </section>
  );
}
