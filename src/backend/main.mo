import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Order "mo:core/Order";
import List "mo:core/List";
import Float "mo:core/Float";

actor {
  type JournalEntry = {
    date : Time.Time;
    content : Text;
    moodScore : Int;
  };

  type Task = {
    id : Nat;
    title : Text;
    category : Text;
    completed : Bool;
    createdAt : Time.Time;
  };

  type Expense = {
    id : Nat;
    amount : Float;
    category : Text;
    description : Text;
    date : Time.Time;
  };

  type Goal = {
    category : Text;
    targetAmount : Float;
    currentAmount : Float;
    startDate : Time.Time;
    endDate : Time.Time;
  };

  module Expense {
    public func compareByAmount(e1 : Expense, e2 : Expense) : Order.Order {
      Float.compare(e1.amount, e2.amount);
    };
  };

  let journals = Map.empty<Principal, List.List<JournalEntry>>();
  let tasks = Map.empty<Principal, List.List<Task>>();
  let expenses = Map.empty<Principal, List.List<Expense>>();
  let goals = Map.empty<Principal, List.List<Goal>>();

  public shared ({ caller }) func addJournalEntry(content : Text, moodScore : Int) : async () {
    let entry : JournalEntry = {
      date = Time.now();
      content;
      moodScore;
    };

    let userEntries = switch (journals.get(caller)) {
      case (null) { List.empty<JournalEntry>() };
      case (?existing) { existing };
    };

    userEntries.add(entry);
    journals.add(caller, userEntries);
  };

  public shared ({ caller }) func addTask(title : Text, category : Text) : async () {
    let newTask : Task = {
      id = Int.abs(Time.now());
      title;
      category;
      completed = false;
      createdAt = Time.now();
    };

    let userTasks = switch (tasks.get(caller)) {
      case (null) { List.empty<Task>() };
      case (?existing) { existing };
    };

    userTasks.add(newTask);
    tasks.add(caller, userTasks);
  };

  public shared ({ caller }) func completeTask(id : Nat) : async Bool {
    switch (tasks.get(caller)) {
      case (null) { false };
      case (?userTasks) {
        let updatedTasks = userTasks.map<Task, Task>(
          func(task) {
            if (task.id == id) {
              { task with completed = true };
            } else {
              task;
            };
          }
        );
        tasks.add(caller, updatedTasks);
        true;
      };
    };
  };

  public shared ({ caller }) func addExpense(amount : Float, category : Text, description : Text) : async () {
    let newExpense : Expense = {
      id = Int.abs(Time.now());
      amount;
      category;
      description;
      date = Time.now();
    };

    let userExpenses = switch (expenses.get(caller)) {
      case (null) { List.empty<Expense>() };
      case (?existing) { existing };
    };

    userExpenses.add(newExpense);
    expenses.add(caller, userExpenses);
  };

  public shared ({ caller }) func setGoal(category : Text, targetAmount : Float, startDate : Time.Time, endDate : Time.Time) : async () {
    let newGoal : Goal = {
      category;
      targetAmount;
      currentAmount = 0.0;
      startDate;
      endDate;
    };

    let userGoals = switch (goals.get(caller)) {
      case (null) { List.empty<Goal>() };
      case (?existing) { existing };
    };

    userGoals.add(newGoal);
    goals.add(caller, userGoals);
  };

  public query ({ caller }) func getExpensesByCategory(category : Text) : async [Expense] {
    switch (expenses.get(caller)) {
      case (null) { [] };
      case (?userExpenses) {
        let filtered = userExpenses.filter(
          func(expense) { expense.category == category }
        );
        filtered.toArray().sort(Expense.compareByAmount);
      };
    };
  };

  public query ({ caller }) func getJournalEntryByDay(date : Time.Time) : async ?JournalEntry {
    switch (journals.get(caller)) {
      case (null) { null };
      case (?userEntries) {
        let filtered = userEntries.filter(
          func(entry) {
            entry.date == date;
          }
        );
        let filteredArray = filtered.toArray();
        if (filteredArray.isEmpty()) {
          null;
        } else {
          ?filteredArray[0];
        };
      };
    };
  };
};
