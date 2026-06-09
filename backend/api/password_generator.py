import string 
import json
import random

def password_generator():
    password = []
    letters = [letter for letter in string.ascii_letters]
    
    for _ in range(6):
        password.append(random.choice(letters))
    

    digits = [number for number in string.digits]
    for _ in range(1):
        password += random.choice(digits)
    

    chars = [char for char in string.punctuation]
    for _ in range(1):
        if chars != '?':
            password.append(random.choice(chars))
    
    random.shuffle(password)

    new_passwd = ''
    
    for passwd in password:
        new_passwd += passwd
    
    message ={
        'password': new_passwd
    }
    json_data = json.dumps(message, indent=2)


    return json_data
    
