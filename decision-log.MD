# Birthday Reminder – Decision Log

## Part 1: The Form and the List

### Reflection: Event Handlers vs. Effects

Adding and deleting birthdays belong in event handlers because they happen when the user submits the form or clicks the Delete button. They don't need to be in an effect because they are caused by user actions, not by the component rendering or state changing.

## Part 2: The Clock

### Prediction

- I will store the current time (now) in state so the app re-renders every second.
- I will only need one timer for 5 birthdays because all the countdowns use the same current time.

### Decision 1: Countdown Calculations

At App.jsx, I calculated the countdowns during render using getBirthdayStatus() and formatCountdown() because they need to update whenever the current time changes. The alternative was storing the countdowns in state, but I didn't use that because it would mean keeping track of information that can already be calculated. I checked this by watching the countdowns update every second.

### Decision 2: One Interval

At App.jsx, I used one setInterval inside a useEffect because all the birthdays can use the same current time to update their countdowns. The alternative was using a separate interval for each birthday, but I didn't use that because it would create unnecessary timers. I checked this by adding console logs and testing the interval with React StrictMode.

### StrictMode Test

- With cleanup: The console showed start, stop, start, followed by one tick every second.
- Without cleanup: The console showed about two ticks per second because two intervals were running at the same time.
- What does this prove? It shows that the cleanup is working because it stops the first interval before the second one starts.
- Why is this bug easy to miss? The countdowns can still look normal because both intervals are updating the current time. However, the app is doing extra work by running two intervals instead of one.


## Part 3: Birthday Alerts

### Prediction

If I checked isToday every second and showed an alert whenever it was true, the alert would keep appearing every second for 24 hours. This would cause the same birthday alert to appear over and over instead of just once.

### Decision 3: Alert Tracking

At App.jsx, I put the alert check in its own useEffect so it checks for birthdays whenever the time or birthday list changes. I used useRef to keep track of which birthdays have already triggered an alert. I also saved the alerted IDs in localStorage so they are still remembered after refreshing the page.

The alternative was using state to track alerted birthdays, but I didn't use that because changing the state would cause extra re-renders. I checked this by testing birthdays that reached their scheduled time and making sure each alert only appeared once.

### Alert Tests

| Test | Expected Result | Actual Result |
|---|---|---|
| One birthday reaches its time | One alert, once | Passed - the birthday alert appeared once and did not repeat. |
| Two birthdays set to the same minute | Both names appear in one alert | Passed - both names appeared together in one alert. |
| Delete a birthday before its time | No alert for that person | Passed - no alert appeared after the birthday was deleted. |
| Refresh after an alert fires | The alert does not appear again | Passed - the alert did not appear again after refreshing because the alerted ID was saved in localStorage. |


## Part 4: Remember the List

### Decision 4: Loading and Saving Data

At App.jsx, I used useState(() => loadBirthdays()) to load the saved birthdays when the app starts. I used a separate useEffect to save the birthday list whenever it changes.

The alternative was loading the birthdays inside a useEffect, but I didn't use that because the saving effect could run before the birthdays finish loading. This could cause the empty list to overwrite the birthdays already saved in localStorage.

I checked this by adding birthdays, refreshing the page, and making sure they were still there.

### Loading Bug

If I loaded the birthdays inside a useEffect, the app would start with an empty list. The saving effect could run before the saved birthdays were loaded and overwrite them with an empty array.

Using useState(() => loadBirthdays()) fixes this because the birthdays are loaded when the state is first created instead of waiting until after the app renders.

### localStorage Tests

| Test | Expected Result | Actual Result |
|---|---|---|
| Add two birthdays | Both appear in the list | Passed - both birthdays appeared in the list. |
| Refresh the page | Both birthdays remain | Passed - both birthdays were still there after refreshing. |
| Delete a birthday and refresh | Deleted birthday stays deleted | Passed - the deleted birthday did not reappear after refreshing. |